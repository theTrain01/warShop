package middleware

import (
	"net/http"

	"warborn-east/backend/internal/auth"
	"warborn-east/backend/internal/database"
)

func RequireAuth(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		cookie, err := r.Cookie("warborn_session")
		if err != nil {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		userID, err := auth.GetUserIDBySession(database.DB, cookie.Value)
		if err != nil {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		ctx := auth.WithUser(r.Context(), userID)
		next(w, r.WithContext(ctx))
	}
}

func OptionalAuth(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		cookie, err := r.Cookie("warborn_session")
		if err == nil {
			if userID, err := auth.GetUserIDBySession(database.DB, cookie.Value); err == nil {
				ctx := auth.WithUser(r.Context(), userID)
				r = r.WithContext(ctx)
			}
		}
		next(w, r)
	}
}
