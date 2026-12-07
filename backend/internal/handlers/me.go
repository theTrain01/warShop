package handlers

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"strings"

	"warborn-east/backend/internal/auth"
	"warborn-east/backend/internal/database"
	"warborn-east/backend/internal/models"
)

/* ---------- GET /api/me/orders ---------- */

func MyOrders(w http.ResponseWriter, r *http.Request) {
	userID, ok := auth.UserFromContext(r.Context())
	if !ok {
		writeError(w, http.StatusUnauthorized, "unauthorized")
		return
	}

	rows, err := database.DB.Query(`
		SELECT id, order_number, user_id, email, first_name, last_name, phone,
		       country, city, street, apartment, postal_code,
		       subtotal, total, status,
		       strftime('%Y-%m-%dT%H:%M:%SZ', created_at)
		FROM orders
		WHERE user_id = ?
		ORDER BY id DESC`, userID)
	if err != nil {
		http.Error(w, "internal error", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	list := make([]models.Order, 0)
	for rows.Next() {
		var o models.Order
		var uid sql.NullInt64
		if err := rows.Scan(
			&o.ID, &o.OrderNumber, &uid, &o.Email, &o.FirstName, &o.LastName, &o.Phone,
			&o.Country, &o.City, &o.Street, &o.Apartment, &o.PostalCode,
			&o.Subtotal, &o.Total, &o.Status, &o.CreatedAt,
		); err != nil {
			http.Error(w, "internal error", http.StatusInternalServerError)
			return
		}
		if uid.Valid {
			id := int(uid.Int64)
			o.UserID = &id
		}
		o.Items = []models.OrderItem{}
		list = append(list, o)
	}

	writeJSON(w, http.StatusOK, list)
}

/* ---------- PATCH /api/me/password ---------- */

func ChangePassword(w http.ResponseWriter, r *http.Request) {
	userID, ok := auth.UserFromContext(r.Context())
	if !ok {
		writeError(w, http.StatusUnauthorized, "unauthorized")
		return
	}

	var body struct {
		OldPassword string `json:"oldPassword"`
		NewPassword string `json:"newPassword"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeError(w, http.StatusBadRequest, "invalid_request")
		return
	}

	body.OldPassword = strings.TrimSpace(body.OldPassword)
	body.NewPassword = strings.TrimSpace(body.NewPassword)

	if len(body.NewPassword) < 8 {
		writeError(w, http.StatusBadRequest, "weak_password")
		return
	}
	if body.OldPassword == body.NewPassword {
		writeError(w, http.StatusBadRequest, "same_password")
		return
	}

	var currentHash string
	if err := database.DB.QueryRow(
		"SELECT password_hash FROM users WHERE id = ?", userID,
	).Scan(&currentHash); err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	if !auth.CheckPassword(currentHash, body.OldPassword) {
		writeError(w, http.StatusUnauthorized, "invalid_password")
		return
	}

	newHash, err := auth.HashPassword(body.NewPassword)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	if _, err := database.DB.Exec(
		"UPDATE users SET password_hash = ? WHERE id = ?", newHash, userID,
	); err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}
