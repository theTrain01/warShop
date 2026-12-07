package models

import "time"

type ProductSize struct {
	Label     string `json:"label"`
	Available bool   `json:"available"`
}

type ProductSpec struct {
	LabelRu string `json:"labelRu"`
	LabelEn string `json:"labelEn"`
	ValueRu string `json:"valueRu"`
	ValueEn string `json:"valueEn"`
}

type Product struct {
	ID            int           `json:"id"`
	Name          string        `json:"name"`
	Price         int           `json:"price"`
	Category      string        `json:"category"`
	Color         string        `json:"color"`
	Images        []string      `json:"images"`
	Sizes         []ProductSize `json:"sizes"`
	DescriptionRu string        `json:"descriptionRu"`
	DescriptionEn string        `json:"descriptionEn"`
	Specs         []ProductSpec `json:"specs"`
}

type User struct {
	ID        int       `json:"id"`
	Email     string    `json:"email"`
	Username  string    `json:"username"`
	CreatedAt time.Time `json:"createdAt"`
}
