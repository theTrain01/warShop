package handlers

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"strconv"

	"warborn-east/backend/internal/database"
	"warborn-east/backend/internal/models"
)

func AdminListOrders(w http.ResponseWriter, r *http.Request) {
	status := r.URL.Query().Get("status")
	limitStr := r.URL.Query().Get("limit")
	offsetStr := r.URL.Query().Get("offset")

	limit := 50
	offset := 0
	if l, err := strconv.Atoi(limitStr); err == nil && l > 0 && l <= 200 {
		limit = l
	}
	if o, err := strconv.Atoi(offsetStr); err == nil && o >= 0 {
		offset = o
	}

	query := `
		SELECT id, order_number, user_id, email, first_name, last_name, phone,
		       country, city, street, apartment, postal_code,
		       subtotal, total, status,
		       strftime('%Y-%m-%dT%H:%M:%SZ', created_at)
		FROM orders`
	args := []any{}

	if status != "" {
		query += " WHERE status = ?"
		args = append(args, status)
	}

	query += " ORDER BY id DESC LIMIT ? OFFSET ?"
	args = append(args, limit, offset)

	rows, err := database.DB.Query(query, args...)
	if err != nil {
		http.Error(w, "internal error", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	list := make([]models.Order, 0)
	for rows.Next() {
		var o models.Order
		var userID sql.NullInt64
		if err := rows.Scan(
			&o.ID, &o.OrderNumber, &userID, &o.Email, &o.FirstName, &o.LastName, &o.Phone,
			&o.Country, &o.City, &o.Street, &o.Apartment, &o.PostalCode,
			&o.Subtotal, &o.Total, &o.Status, &o.CreatedAt,
		); err != nil {
			http.Error(w, "internal error", http.StatusInternalServerError)
			return
		}
		if userID.Valid {
			id := int(userID.Int64)
			o.UserID = &id
		}
		// список — без items, чтобы было легче
		o.Items = []models.OrderItem{}
		list = append(list, o)
	}

	writeJSON(w, http.StatusOK, list)
}

func AdminOrderStats(w http.ResponseWriter, r *http.Request) {
	var newCount, totalCount, paidCount, shippedCount, doneCount int
	database.DB.QueryRow("SELECT COUNT(*) FROM orders WHERE status = 'new'").Scan(&newCount)
	database.DB.QueryRow("SELECT COUNT(*) FROM orders").Scan(&totalCount)
	database.DB.QueryRow("SELECT COUNT(*) FROM orders WHERE status = 'paid'").Scan(&paidCount)
	database.DB.QueryRow("SELECT COUNT(*) FROM orders WHERE status = 'shipped'").Scan(&shippedCount)
	database.DB.QueryRow("SELECT COUNT(*) FROM orders WHERE status = 'done'").Scan(&doneCount)

	writeJSON(w, http.StatusOK, map[string]int{
		"new":     newCount,
		"total":   totalCount,
		"paid":    paidCount,
		"shipped": shippedCount,
		"done":    doneCount,
	})
}

func AdminUpdateOrderStatus(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid_id")
		return
	}

	var body struct {
		Status string `json:"status"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeError(w, http.StatusBadRequest, "invalid_request")
		return
	}

	allowed := map[string]bool{
		"new": true, "paid": true, "shipped": true,
		"done": true, "cancelled": true,
	}
	if !allowed[body.Status] {
		writeError(w, http.StatusBadRequest, "invalid_status")
		return
	}

	res, err := database.DB.Exec(
		"UPDATE orders SET status = ? WHERE id = ?", body.Status, id,
	)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}
	affected, _ := res.RowsAffected()
	if affected == 0 {
		writeError(w, http.StatusNotFound, "not_found")
		return
	}

	writeJSON(w, http.StatusOK, map[string]string{"status": body.Status})
}
