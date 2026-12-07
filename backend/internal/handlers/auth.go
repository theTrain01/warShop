package handlers

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"regexp"
	"strings"
	"time"

	"warborn-east/backend/internal/auth"
	"warborn-east/backend/internal/database"
)

var emailRegex = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]+$`)

type credentials struct {
	Email    string `json:"email"`
	Username string `json:"username,omitempty"`
	Password string `json:"password"`
}

type publicUser struct {
	ID       int    `json:"id"`
	Email    string `json:"email"`
	Username string `json:"username"`
	Role     string `json:"role"`
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}

func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

func setSessionCookie(w http.ResponseWriter, sessionID string, expires time.Time) {
	http.SetCookie(w, &http.Cookie{
		Name:     "warborn_session",
		Value:    sessionID,
		Path:     "/",
		Expires:  expires,
		MaxAge:   int(auth.SessionTTL.Seconds()),
		HttpOnly: true,
		Secure:   false, // true в продакшене (HTTPS)
		SameSite: http.SameSiteLaxMode,
	})
}

func clearSessionCookie(w http.ResponseWriter) {
	http.SetCookie(w, &http.Cookie{
		Name:     "warborn_session",
		Value:    "",
		Path:     "/",
		MaxAge:   -1,
		HttpOnly: true,
		Secure:   false,
		SameSite: http.SameSiteLaxMode,
	})
}

func Register(w http.ResponseWriter, r *http.Request) {
	var c credentials
	if err := json.NewDecoder(r.Body).Decode(&c); err != nil {
		writeError(w, http.StatusBadRequest, "invalid_request")
		return
	}

	c.Email = strings.TrimSpace(strings.ToLower(c.Email))
	c.Username = strings.TrimSpace(c.Username)

	if !emailRegex.MatchString(c.Email) {
		writeError(w, http.StatusBadRequest, "invalid_email")
		return
	}
	if len(c.Username) < 3 || len(c.Username) > 30 {
		writeError(w, http.StatusBadRequest, "invalid_username")
		return
	}
	if !regexp.MustCompile(`^[a-zA-Z0-9_-]+$`).MatchString(c.Username) {
		writeError(w, http.StatusBadRequest, "invalid_username")
		return
	}
	if len(c.Password) < 8 {
		writeError(w, http.StatusBadRequest, "weak_password")
		return
	}

	// проверка email
	var existsEmail int
	if err := database.DB.QueryRow(
		"SELECT COUNT(*) FROM users WHERE email = ?", c.Email,
	).Scan(&existsEmail); err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}
	if existsEmail > 0 {
		writeError(w, http.StatusConflict, "email_exists")
		return
	}

	// проверка username
	var existsUsername int
	if err := database.DB.QueryRow(
		"SELECT COUNT(*) FROM users WHERE username = ?", c.Username,
	).Scan(&existsUsername); err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}
	if existsUsername > 0 {
		writeError(w, http.StatusConflict, "username_exists")
		return
	}

	hash, err := auth.HashPassword(c.Password)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	res, err := database.DB.Exec(
		"INSERT INTO users (email, username, password_hash, role) VALUES (?, ?, ?, 'user')",
		c.Email, c.Username, hash,
	)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	userID, _ := res.LastInsertId()

	sessionID, err := auth.CreateSession(database.DB, int(userID))
	if err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	setSessionCookie(w, sessionID, time.Now().Add(auth.SessionTTL))
	writeJSON(w, http.StatusCreated, publicUser{
		ID:       int(userID),
		Email:    c.Email,
		Username: c.Username,
		Role:     "user",
	})
}

func Login(w http.ResponseWriter, r *http.Request) {
	var c credentials
	if err := json.NewDecoder(r.Body).Decode(&c); err != nil {
		writeError(w, http.StatusBadRequest, "invalid_request")
		return
	}

	login := strings.TrimSpace(strings.ToLower(c.Email)) // поле "email" = email ИЛИ username
	if login == "" || c.Password == "" {
		writeError(w, http.StatusBadRequest, "invalid_request")
		return
	}

	var userID int
	var email, username, hash, role string
	err := database.DB.QueryRow(`
		SELECT id, email, username, password_hash, role
		FROM users
		WHERE email = ? COLLATE NOCASE
		   OR username = ? COLLATE NOCASE
		LIMIT 1`,
		login, login,
	).Scan(&userID, &email, &username, &hash, &role)

	if err == sql.ErrNoRows {
		writeError(w, http.StatusUnauthorized, "invalid_credentials")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	if !auth.CheckPassword(hash, c.Password) {
		writeError(w, http.StatusUnauthorized, "invalid_credentials")
		return
	}

	sessionID, err := auth.CreateSession(database.DB, userID)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	setSessionCookie(w, sessionID, time.Now().Add(auth.SessionTTL))
	writeJSON(w, http.StatusOK, publicUser{
		ID:       userID,
		Email:    email,
		Username: username,
		Role:     role,
	})
}

func Logout(w http.ResponseWriter, r *http.Request) {
	cookie, err := r.Cookie("warborn_session")
	if err == nil {
		auth.DeleteSession(database.DB, cookie.Value)
	}
	clearSessionCookie(w)
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func Me(w http.ResponseWriter, r *http.Request) {
	userID, ok := auth.UserFromContext(r.Context())
	if !ok {
		writeError(w, http.StatusUnauthorized, "unauthorized")
		return
	}

	var email, username, role string
	if err := database.DB.QueryRow(
		"SELECT email, username, role FROM users WHERE id = ?", userID,
	).Scan(&email, &username, &role); err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	writeJSON(w, http.StatusOK, publicUser{
		ID:       userID,
		Email:    email,
		Username: username,
		Role:     role,
	})
}
