package auth

import (
	"crypto/rand"
	"database/sql"
	"encoding/hex"
	"errors"
	"time"
)

const SessionTTL = 30 * 24 * time.Hour

var ErrSessionNotFound = errors.New("session not found")

func newSessionID() (string, error) {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		return "", err
	}
	return hex.EncodeToString(b), nil
}

func CreateSession(db *sql.DB, userID int) (string, error) {
	id, err := newSessionID()
	if err != nil {
		return "", err
	}
	expiresAt := time.Now().Add(SessionTTL)
	_, err = db.Exec(
		"INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
		id, userID, expiresAt,
	)
	if err != nil {
		return "", err
	}
	return id, nil
}

func GetUserIDBySession(db *sql.DB, id string) (int, error) {
	var userID int
	var expiresAt time.Time
	err := db.QueryRow(
		"SELECT user_id, expires_at FROM sessions WHERE id = ?", id,
	).Scan(&userID, &expiresAt)
	if err == sql.ErrNoRows {
		return 0, ErrSessionNotFound
	}
	if err != nil {
		return 0, err
	}
	if time.Now().After(expiresAt) {
		db.Exec("DELETE FROM sessions WHERE id = ?", id)
		return 0, ErrSessionNotFound
	}
	return userID, nil
}

func DeleteSession(db *sql.DB, id string) error {
	_, err := db.Exec("DELETE FROM sessions WHERE id = ?", id)
	return err
}
