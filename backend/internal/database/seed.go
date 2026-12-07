package database

import (
	"encoding/json"
	"fmt"

	"warborn-east/backend/internal/models"
)

func Seed() error {
	var count int
	if err := DB.QueryRow("SELECT COUNT(*) FROM products").Scan(&count); err != nil {
		return err
	}
	if count > 0 {
		return nil
	}

	for _, p := range seedProducts {
		images, _ := json.Marshal(p.Images)
		sizes, _ := json.Marshal(p.Sizes)
		specs, _ := json.Marshal(p.Specs)

		_, err := DB.Exec(`
			INSERT INTO products (id, name, price, category, color, images, sizes, description_ru, description_en, specs)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
			p.ID, p.Name, p.Price, p.Category, p.Color,
			string(images), string(sizes),
			p.DescriptionRu, p.DescriptionEn, string(specs),
		)
		if err != nil {
			return fmt.Errorf("insert product %d: %w", p.ID, err)
		}
	}
	return nil
}

var seedProducts = []models.Product{
	{
		ID: 1, Name: "Graphic Baggy", Price: 2500, Category: "clothing", Color: "BLACK",
		Images: []string{"/images/tee-01.webp"},
		Sizes: []models.ProductSize{
			{Label: "S", Available: true}, {Label: "M", Available: true},
			{Label: "L", Available: true}, {Label: "XL", Available: true},
		},
		DescriptionRu: "Футболка свободного кроя с графическим принтом.",
		DescriptionEn: "Loose-fit t-shirt with graphic print.",
		Specs: []models.ProductSpec{
			{LabelRu: "Состав", LabelEn: "Composition", ValueRu: "100% хлопок", ValueEn: "100% cotton"},
			{LabelRu: "Крой", LabelEn: "Fit", ValueRu: "Oversize", ValueEn: "Oversize"},
			{LabelRu: "Уход", LabelEn: "Care", ValueRu: "Стирка 30°", ValueEn: "Wash at 30°"},
		},
	},
	{
		ID: 2, Name: "'Falling' Graphic Baggy", Price: 3000, Category: "clothing", Color: "BLACK",
		Images: []string{"/images/tee-02.webp"},
		Sizes: []models.ProductSize{
			{Label: "S", Available: true}, {Label: "M", Available: true},
			{Label: "L", Available: true}, {Label: "XL", Available: true},
		},
		DescriptionRu: "Футболка свободного кроя с принтом 'Falling'.",
		DescriptionEn: "Loose-fit t-shirt with 'Falling' print.",
		Specs: []models.ProductSpec{
			{LabelRu: "Состав", LabelEn: "Composition", ValueRu: "100% хлопок", ValueEn: "100% cotton"},
			{LabelRu: "Крой", LabelEn: "Fit", ValueRu: "Oversize", ValueEn: "Oversize"},
		},
	},
	{
		ID: 3, Name: "Afterthought Graphic", Price: 1800, Category: "clothing", Color: "BLACK",
		Images: []string{"/images/tee-03.webp"},
		Sizes: []models.ProductSize{
			{Label: "M", Available: true}, {Label: "L", Available: true}, {Label: "XL", Available: true},
		},
		DescriptionRu: "Футболка с принтом Afterthought.",
		DescriptionEn: "T-shirt with Afterthought print.",
		Specs: []models.ProductSpec{
			{LabelRu: "Состав", LabelEn: "Composition", ValueRu: "100% хлопок", ValueEn: "100% cotton"},
			{LabelRu: "Крой", LabelEn: "Fit", ValueRu: "Regular", ValueEn: "Regular"},
		},
	},
	{
		ID: 4, Name: "Shadow Walk Graphic", Price: 2500, Category: "clothing", Color: "BLACK",
		Images: []string{"/images/tee-04.webp"},
		Sizes: []models.ProductSize{
			{Label: "S", Available: true}, {Label: "M", Available: true},
			{Label: "L", Available: true}, {Label: "XL", Available: true},
		},
		DescriptionRu: "Футболка с принтом Shadow Walk.",
		DescriptionEn: "T-shirt with Shadow Walk print.",
		Specs: []models.ProductSpec{
			{LabelRu: "Состав", LabelEn: "Composition", ValueRu: "100% хлопок", ValueEn: "100% cotton"},
		},
	},
	{
		ID: 5, Name: "Crowd Control Graphic", Price: 2700, Category: "clothing", Color: "BLACK",
		Images: []string{"/images/tee-05.webp"},
		Sizes: []models.ProductSize{
			{Label: "S", Available: true}, {Label: "M", Available: true},
			{Label: "L", Available: true}, {Label: "XL", Available: true},
		},
		DescriptionRu: "Футболка с принтом Crowd Control.",
		DescriptionEn: "T-shirt with Crowd Control print.",
		Specs: []models.ProductSpec{
			{LabelRu: "Состав", LabelEn: "Composition", ValueRu: "100% хлопок", ValueEn: "100% cotton"},
		},
	},
	{
		ID: 6, Name: "Discussions Graphic", Price: 2400, Category: "clothing", Color: "BLACK",
		Images: []string{"/images/tee-06.webp"},
		Sizes: []models.ProductSize{
			{Label: "S", Available: true}, {Label: "M", Available: true},
			{Label: "L", Available: true}, {Label: "XL", Available: true},
		},
		DescriptionRu: "Футболка с принтом Discussions.",
		DescriptionEn: "T-shirt with Discussions print.",
		Specs: []models.ProductSpec{
			{LabelRu: "Состав", LabelEn: "Composition", ValueRu: "100% хлопок", ValueEn: "100% cotton"},
		},
	},
	{
		ID: 7, Name: "Line Graph Graphic", Price: 1800, Category: "clothing", Color: "BLACK",
		Images: []string{"/images/tee-07.webp"},
		Sizes: []models.ProductSize{
			{Label: "S", Available: true}, {Label: "M", Available: true},
			{Label: "L", Available: true}, {Label: "XL", Available: true},
		},
		DescriptionRu: "Футболка с принтом Line Graph.",
		DescriptionEn: "T-shirt with Line Graph print.",
		Specs: []models.ProductSpec{
			{LabelRu: "Состав", LabelEn: "Composition", ValueRu: "100% хлопок", ValueEn: "100% cotton"},
		},
	},
	{
		ID: 8, Name: "Rushed Graphic", Price: 2300, Category: "clothing", Color: "BLACK",
		Images: []string{"/images/tee-08.webp"},
		Sizes: []models.ProductSize{
			{Label: "S", Available: true}, {Label: "M", Available: true},
			{Label: "L", Available: true}, {Label: "XL", Available: true},
		},
		DescriptionRu: "Футболка с принтом Rushed.",
		DescriptionEn: "T-shirt with Rushed print.",
		Specs: []models.ProductSpec{
			{LabelRu: "Состав", LabelEn: "Composition", ValueRu: "100% хлопок", ValueEn: "100% cotton"},
		},
	},
	{
		ID: 9, Name: "CONVERSE CHUCK TAYLOR ALL STAR BLACK", Price: 10500, Category: "shoes", Color: "BLACK",
		Images: []string{"/images/boots-01.webp"},
		Sizes: []models.ProductSize{
			{Label: "40", Available: true}, {Label: "41", Available: true},
			{Label: "42", Available: true}, {Label: "43", Available: true},
		},
		DescriptionRu: "Кеды Converse Chuck Taylor All Star в чёрном цвете.",
		DescriptionEn: "Converse Chuck Taylor All Star sneakers in black.",
		Specs: []models.ProductSpec{
			{LabelRu: "Верх", LabelEn: "Upper", ValueRu: "Текстиль", ValueEn: "Textile"},
			{LabelRu: "Подошва", LabelEn: "Sole", ValueRu: "Резина", ValueEn: "Rubber"},
			{LabelRu: "Производство", LabelEn: "Made in", ValueRu: "Вьетнам", ValueEn: "Vietnam"},
		},
	},
	{
		ID: 10, Name: "CONVERSE CHUCK 70 PLUS BLACK", Price: 9900, Category: "shoes", Color: "BLACK",
		Images: []string{"/images/boots-02.webp"},
		Sizes: []models.ProductSize{
			{Label: "40", Available: true}, {Label: "41", Available: true},
			{Label: "42", Available: true}, {Label: "43", Available: true},
		},
		DescriptionRu: "Кеды Converse Chuck 70 Plus в чёрном цвете.",
		DescriptionEn: "Converse Chuck 70 Plus sneakers in black.",
		Specs: []models.ProductSpec{
			{LabelRu: "Верх", LabelEn: "Upper", ValueRu: "Текстиль", ValueEn: "Textile"},
			{LabelRu: "Подошва", LabelEn: "Sole", ValueRu: "Резина", ValueEn: "Rubber"},
		},
	},
	{
		ID: 11, Name: "PUMA PALERMO WHITE GREEN", Price: 7600, Category: "shoes", Color: "WHITE / GREEN",
		Images: []string{"/images/boots-03.webp"},
		Sizes: []models.ProductSize{
			{Label: "40", Available: true}, {Label: "41", Available: true},
			{Label: "42", Available: true}, {Label: "43", Available: true},
		},
		DescriptionRu: "Кроссовки Puma Palermo в белом цвете с зелёными деталями.",
		DescriptionEn: "Puma Palermo sneakers in white with green accents.",
		Specs: []models.ProductSpec{
			{LabelRu: "Верх", LabelEn: "Upper", ValueRu: "Замша / текстиль", ValueEn: "Suede / textile"},
			{LabelRu: "Подошва", LabelEn: "Sole", ValueRu: "Резина", ValueEn: "Rubber"},
		},
	},
	{
		ID: 12, Name: "NIKE P-6000 SILVER WHITE", Price: 8800, Category: "shoes", Color: "SILVER / WHITE",
		Images: []string{"/images/boots-04.webp"},
		Sizes: []models.ProductSize{
			{Label: "40", Available: true}, {Label: "41", Available: true},
			{Label: "42", Available: true}, {Label: "43", Available: true},
		},
		DescriptionRu: "Кроссовки Nike P-6000 в серебристо-белом цвете.",
		DescriptionEn: "Nike P-6000 sneakers in silver-white.",
		Specs: []models.ProductSpec{
			{LabelRu: "Верх", LabelEn: "Upper", ValueRu: "Сетка / синтетика", ValueEn: "Mesh / synthetic"},
			{LabelRu: "Подошва", LabelEn: "Sole", ValueRu: "Резина", ValueEn: "Rubber"},
		},
	},
	{
		ID: 13, Name: "ASICS Gel-Contend Grey Black", Price: 6500, Category: "shoes", Color: "GREY / BLACK",
		Images: []string{"/images/boots-05.webp"},
		Sizes: []models.ProductSize{
			{Label: "40", Available: true}, {Label: "41", Available: true},
			{Label: "42", Available: true}, {Label: "43", Available: true},
		},
		DescriptionRu: "Кроссовки Asics Gel-Contend в серо-чёрном цвете.",
		DescriptionEn: "Asics Gel-Contend sneakers in grey-black.",
		Specs: []models.ProductSpec{
			{LabelRu: "Верх", LabelEn: "Upper", ValueRu: "Сетка", ValueEn: "Mesh"},
			{LabelRu: "Подошва", LabelEn: "Sole", ValueRu: "Резина", ValueEn: "Rubber"},
		},
	},
	{
		ID: 14, Name: "NIKE INITIATOR SILVER RED", Price: 9800, Category: "shoes", Color: "SILVER / RED",
		Images: []string{"/images/boots-06.webp"},
		Sizes: []models.ProductSize{
			{Label: "40", Available: true}, {Label: "41", Available: true},
			{Label: "42", Available: true}, {Label: "43", Available: true},
		},
		DescriptionRu: "Кроссовки Nike Initiator в серебристо-красном цвете.",
		DescriptionEn: "Nike Initiator sneakers in silver-red.",
		Specs: []models.ProductSpec{
			{LabelRu: "Верх", LabelEn: "Upper", ValueRu: "Сетка / синтетика", ValueEn: "Mesh / synthetic"},
		},
	},
	{
		ID: 15, Name: "PUMA Suede XL BLACK WHITE", Price: 5500, Category: "shoes", Color: "BLACK / WHITE",
		Images: []string{"/images/boots-07.webp"},
		Sizes: []models.ProductSize{
			{Label: "40", Available: true}, {Label: "41", Available: true},
			{Label: "42", Available: true}, {Label: "43", Available: true},
		},
		DescriptionRu: "Кроссовки Puma Suede XL в чёрно-белом цвете.",
		DescriptionEn: "Puma Suede XL sneakers in black-white.",
		Specs: []models.ProductSpec{
			{LabelRu: "Верх", LabelEn: "Upper", ValueRu: "Замша", ValueEn: "Suede"},
		},
	},
	{
		ID: 16, Name: "NIKE INITIATOR BLACK", Price: 9900, Category: "shoes", Color: "BLACK",
		Images: []string{"/images/boots-08.webp"},
		Sizes: []models.ProductSize{
			{Label: "40", Available: true}, {Label: "41", Available: true},
			{Label: "42", Available: true}, {Label: "43", Available: true},
		},
		DescriptionRu: "Кроссовки Nike Initiator в чёрном цвете.",
		DescriptionEn: "Nike Initiator sneakers in black.",
		Specs: []models.ProductSpec{
			{LabelRu: "Верх", LabelEn: "Upper", ValueRu: "Сетка / синтетика", ValueEn: "Mesh / synthetic"},
		},
	},
}
