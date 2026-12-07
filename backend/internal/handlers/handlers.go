package handlers

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"strconv"

	"warborn-east/backend/internal/database"
	"warborn-east/backend/internal/models"
)

func ProductsList(w http.ResponseWriter, r *http.Request) {
	rows, err := database.DB.Query(`
		SELECT id, name, price, category, color, images, sizes,
		       description_ru, description_en, specs
		FROM products ORDER BY id`)
	if err != nil {
		http.Error(w, "internal error", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	list := make([]models.Product, 0)
	for rows.Next() {
		p, err := scanProduct(rows)
		if err != nil {
			http.Error(w, "internal error", http.StatusInternalServerError)
			return
		}
		list = append(list, p)
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(list)
}

func ProductByID(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}

	row := database.DB.QueryRow(`
		SELECT id, name, price, category, color, images, sizes,
		       description_ru, description_en, specs
		FROM products WHERE id = ?`, id)

	p, err := scanProduct(row)
	if err == sql.ErrNoRows {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	if err != nil {
		http.Error(w, "internal error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(p)
}

type rowScanner interface {
	Scan(dest ...any) error
}

func scanProduct(s rowScanner) (models.Product, error) {
	var p models.Product
	var imagesJSON, sizesJSON, specsJSON string

	err := s.Scan(
		&p.ID, &p.Name, &p.Price, &p.Category, &p.Color,
		&imagesJSON, &sizesJSON, &p.DescriptionRu, &p.DescriptionEn, &specsJSON,
	)
	if err != nil {
		return p, err
	}

	json.Unmarshal([]byte(imagesJSON), &p.Images)
	json.Unmarshal([]byte(sizesJSON), &p.Sizes)
	json.Unmarshal([]byte(specsJSON), &p.Specs)

	return p, nil
}
