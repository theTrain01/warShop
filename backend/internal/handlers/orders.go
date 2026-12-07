package handlers

import (
	"database/sql"
	"encoding/json"
	"log"
	"net/http"
	"strings"

	"warborn-east/backend/internal/auth"
	"warborn-east/backend/internal/database"
	"warborn-east/backend/internal/models"
	"warborn-east/backend/internal/orders"
)

func CreateOrder(w http.ResponseWriter, r *http.Request) {
	var req models.CreateOrderRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, "invalid_request")
		return
	}

	// базовая валидация
	req.Email = strings.TrimSpace(strings.ToLower(req.Email))
	if !emailRegex.MatchString(req.Email) {
		writeError(w, http.StatusBadRequest, "invalid_email")
		return
	}
	if strings.TrimSpace(req.FirstName) == "" ||
		strings.TrimSpace(req.LastName) == "" ||
		strings.TrimSpace(req.Country) == "" ||
		strings.TrimSpace(req.City) == "" ||
		strings.TrimSpace(req.Street) == "" ||
		strings.TrimSpace(req.PostalCode) == "" {
		writeError(w, http.StatusBadRequest, "missing_fields")
		return
	}
	if len(req.Items) == 0 {
		writeError(w, http.StatusBadRequest, "empty_cart")
		return
	}

	// пересчитываем всё на сервере — не доверяем frontend
	type lineItem struct {
		ProductID int
		Name      string
		Price     int
		Size      string
		Quantity  int
		Image     string
	}

	var lineItems []lineItem
	subtotal := 0

	for _, it := range req.Items {
		if it.Quantity < 1 || it.Quantity > 99 {
			writeError(w, http.StatusBadRequest, "invalid_quantity")
			return
		}

		var p models.Product
		var imagesJSON string
		err := database.DB.QueryRow(`
			SELECT id, name, price, images FROM products WHERE id = ?`,
			it.ProductID,
		).Scan(&p.ID, &p.Name, &p.Price, &imagesJSON)
		if err == sql.ErrNoRows {
			writeError(w, http.StatusBadRequest, "product_not_found")
			return
		}
		if err != nil {
			log.Printf("CreateOrder product query error: %v", err)
			writeError(w, http.StatusInternalServerError, "internal")
			return
		}

		var images []string
		json.Unmarshal([]byte(imagesJSON), &images)
		img := ""
		if len(images) > 0 {
			img = images[0]
		}

		lineItems = append(lineItems, lineItem{
			ProductID: p.ID,
			Name:      p.Name,
			Price:     p.Price,
			Size:      it.Size,
			Quantity:  it.Quantity,
			Image:     img,
		})
		subtotal += p.Price * it.Quantity
	}

	total := subtotal

	// user_id если залогинен
	var userID *int
	if id, ok := auth.UserFromContext(r.Context()); ok {
		userID = &id
	}

	// генерируем уникальный номер
	var orderNumber string
	for i := 0; i < 5; i++ {
		num, err := orders.GenerateOrderNumber()
		if err != nil {
			log.Printf("CreateOrder generate number error: %v", err)
			writeError(w, http.StatusInternalServerError, "internal")
			return
		}
		var exists int
		database.DB.QueryRow(
			"SELECT COUNT(*) FROM orders WHERE order_number = ?", num,
		).Scan(&exists)
		if exists == 0 {
			orderNumber = num
			break
		}
	}
	if orderNumber == "" {
		log.Printf("CreateOrder could not generate unique number")
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	// транзакция — либо всё, либо ничего
	tx, err := database.DB.Begin()
	if err != nil {
		log.Printf("CreateOrder begin tx error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}
	defer tx.Rollback()

	res, err := tx.Exec(`
		INSERT INTO orders (
			order_number, user_id, email, first_name, last_name, phone,
			country, city, street, apartment, postal_code,
			subtotal, total, status
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
		orderNumber, userID, req.Email, req.FirstName, req.LastName, req.Phone,
		req.Country, req.City, req.Street, req.Apartment, req.PostalCode,
		subtotal, total,
	)
	if err != nil {
		log.Printf("CreateOrder insert order error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	orderID, _ := res.LastInsertId()

	for _, li := range lineItems {
		_, err := tx.Exec(`
			INSERT INTO order_items (order_id, product_id, name, price, size, quantity, image)
			VALUES (?, ?, ?, ?, ?, ?, ?)`,
			orderID, li.ProductID, li.Name, li.Price, li.Size, li.Quantity, li.Image,
		)
		if err != nil {
			log.Printf("CreateOrder insert item error: %v", err)
			writeError(w, http.StatusInternalServerError, "internal")
			return
		}
	}

	if err := tx.Commit(); err != nil {
		log.Printf("CreateOrder commit error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	writeJSON(w, http.StatusCreated, map[string]any{
		"orderNumber": orderNumber,
		"subtotal":    subtotal,
		"total":       total,
	})
}

func GetOrderByNumber(w http.ResponseWriter, r *http.Request) {
	number := r.PathValue("number")
	if number == "" {
		writeError(w, http.StatusBadRequest, "invalid_number")
		return
	}

	var o models.Order
	var userID sql.NullInt64
	err := database.DB.QueryRow(`
		SELECT id, order_number, user_id, email, first_name, last_name, phone,
		       country, city, street, apartment, postal_code,
		       subtotal, total, status,
		       strftime('%Y-%m-%dT%H:%M:%SZ', created_at)
		FROM orders WHERE order_number = ?`, number,
	).Scan(
		&o.ID, &o.OrderNumber, &userID, &o.Email, &o.FirstName, &o.LastName, &o.Phone,
		&o.Country, &o.City, &o.Street, &o.Apartment, &o.PostalCode,
		&o.Subtotal, &o.Total, &o.Status, &o.CreatedAt,
	)
	if err == sql.ErrNoRows {
		writeError(w, http.StatusNotFound, "not_found")
		return
	}
	if err != nil {
		log.Printf("GetOrderByNumber scan error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}
	if userID.Valid {
		id := int(userID.Int64)
		o.UserID = &id
	}

	// Проверка доступа
	if o.UserID != nil {
		// заказ залогиненного пользователя
		currentUserID, isLogged := auth.UserFromContext(r.Context())
		isOwner := isLogged && currentUserID == *o.UserID
		isAdmin := isLogged && isUserAdmin(currentUserID)

		if !isOwner && !isAdmin {
			// не палим существование заказа — отдаём 404
			writeError(w, http.StatusNotFound, "not_found")
			return
		}
	}
	// если o.UserID == nil → гостевой заказ, доступ по номеру разрешён

	// загружаем items
	rows, err := database.DB.Query(`
		SELECT id, product_id, name, price, size, quantity, image
		FROM order_items WHERE order_id = ?`, o.ID)
	if err != nil {
		log.Printf("GetOrderByNumber items query error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}
	defer rows.Close()

	o.Items = make([]models.OrderItem, 0)
	for rows.Next() {
		var it models.OrderItem
		if err := rows.Scan(
			&it.ID, &it.ProductID, &it.Name, &it.Price, &it.Size, &it.Quantity, &it.Image,
		); err != nil {
			log.Printf("GetOrderByNumber item scan error: %v", err)
			writeError(w, http.StatusInternalServerError, "internal")
			return
		}
		o.Items = append(o.Items, it)
	}

	writeJSON(w, http.StatusOK, o)
}

func isUserAdmin(userID int) bool {
	var role string
	err := database.DB.QueryRow(
		"SELECT role FROM users WHERE id = ?", userID,
	).Scan(&role)
	return err == nil && role == "admin"
}
