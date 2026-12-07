package handlers

import (
	"database/sql"
	"encoding/json"
	"log"
	"net/http"
	"strconv"
	"strings"

	"warborn-east/backend/internal/database"
	"warborn-east/backend/internal/models"
)

type productInput struct {
	Name          string               `json:"name"`
	Price         int                  `json:"price"`
	Category      string               `json:"category"`
	Color         string               `json:"color"`
	Images        []string             `json:"images"`
	Sizes         []models.ProductSize `json:"sizes"`
	DescriptionRu string               `json:"descriptionRu"`
	DescriptionEn string               `json:"descriptionEn"`
	Specs         []models.ProductSpec `json:"specs"`
}

func validateProductInput(in *productInput) string {
	in.Name = strings.TrimSpace(in.Name)
	in.Category = strings.TrimSpace(in.Category)
	in.Color = strings.TrimSpace(in.Color)

	if in.Name == "" {
		return "invalid_name"
	}
	if in.Price < 1 {
		return "invalid_price"
	}
	if in.Category != "clothing" && in.Category != "shoes" {
		return "invalid_category"
	}
	if len(in.Images) == 0 {
		return "missing_images"
	}
	if len(in.Sizes) == 0 {
		return "missing_sizes"
	}
	for _, s := range in.Sizes {
		if strings.TrimSpace(s.Label) == "" {
			return "invalid_size"
		}
	}
	return ""
}

func CreateProduct(w http.ResponseWriter, r *http.Request) {
	var in productInput
	if err := json.NewDecoder(r.Body).Decode(&in); err != nil {
		writeError(w, http.StatusBadRequest, "invalid_request")
		return
	}
	if errCode := validateProductInput(&in); errCode != "" {
		writeError(w, http.StatusBadRequest, errCode)
		return
	}

	imagesJSON, _ := json.Marshal(in.Images)
	sizesJSON, _ := json.Marshal(in.Sizes)
	specsJSON, _ := json.Marshal(in.Specs)

	res, err := database.DB.Exec(`
		INSERT INTO products
			(name, price, category, color, images, sizes, description_ru, description_en, specs)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		in.Name, in.Price, in.Category, in.Color,
		string(imagesJSON), string(sizesJSON),
		in.DescriptionRu, in.DescriptionEn, string(specsJSON),
	)
	if err != nil {
		log.Printf("CreateProduct insert error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	id, _ := res.LastInsertId()
	writeJSON(w, http.StatusCreated, map[string]int64{"id": id})
}

func UpdateProduct(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid_id")
		return
	}

	var in productInput
	if err := json.NewDecoder(r.Body).Decode(&in); err != nil {
		writeError(w, http.StatusBadRequest, "invalid_request")
		return
	}
	if errCode := validateProductInput(&in); errCode != "" {
		writeError(w, http.StatusBadRequest, errCode)
		return
	}

	imagesJSON, _ := json.Marshal(in.Images)
	sizesJSON, _ := json.Marshal(in.Sizes)
	specsJSON, _ := json.Marshal(in.Specs)

	res, err := database.DB.Exec(`
		UPDATE products SET
			name = ?, price = ?, category = ?, color = ?,
			images = ?, sizes = ?,
			description_ru = ?, description_en = ?, specs = ?
		WHERE id = ?`,
		in.Name, in.Price, in.Category, in.Color,
		string(imagesJSON), string(sizesJSON),
		in.DescriptionRu, in.DescriptionEn, string(specsJSON),
		id,
	)
	if err != nil {
		log.Printf("UpdateProduct error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	affected, _ := res.RowsAffected()
	if affected == 0 {
		// возможно товар существует но данные не изменились — проверим
		var exists int
		database.DB.QueryRow("SELECT COUNT(*) FROM products WHERE id = ?", id).Scan(&exists)
		if exists == 0 {
			writeError(w, http.StatusNotFound, "not_found")
			return
		}
	}

	writeJSON(w, http.StatusOK, map[string]int{"id": id})
}

func DeleteProduct(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid_id")
		return
	}

	// Проверяем, есть ли заказы с этим товаром
	var usedInOrders int
	if err := database.DB.QueryRow(
		"SELECT COUNT(*) FROM order_items WHERE product_id = ?", id,
	).Scan(&usedInOrders); err != nil {
		log.Printf("DeleteProduct check error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}
	if usedInOrders > 0 {
		writeError(w, http.StatusConflict, "product_in_use")
		return
	}

	res, err := database.DB.Exec("DELETE FROM products WHERE id = ?", id)
	if err != nil {
		log.Printf("DeleteProduct error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}
	affected, _ := res.RowsAffected()
	if affected == 0 {
		writeError(w, http.StatusNotFound, "not_found")
		return
	}

	writeJSON(w, http.StatusOK, map[string]string{"status": "deleted"})
}

func AdminGetProduct(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid_id")
		return
	}

	row := database.DB.QueryRow(`
		SELECT id, name, price, category, color, images, sizes,
		       description_ru, description_en, specs
		FROM products WHERE id = ?`, id)

	p, err := scanProduct(row)
	if err == sql.ErrNoRows {
		writeError(w, http.StatusNotFound, "not_found")
		return
	}
	if err != nil {
		log.Printf("AdminGetProduct error: %v", err)
		writeError(w, http.StatusInternalServerError, "internal")
		return
	}

	writeJSON(w, http.StatusOK, p)
}
