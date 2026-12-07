package middleware

import (
	"net/http"

	"warborn-east/backend/internal/auth"
	"warborn-east/backend/internal/database"
)

func RequireAdmin(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, ok := auth.UserFromContext(r.Context())
		if !ok {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}

		var role string
		if err := database.DB.QueryRow(
			"SELECT role FROM users WHERE id = ?", userID,
		).Scan(&role); err != nil {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		if role != "admin" {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}

		next(w, r)
	}
}
