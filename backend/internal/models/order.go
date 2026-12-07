package models

type OrderItem struct {
	ID        int    `json:"id"`
	ProductID int    `json:"productId"`
	Name      string `json:"name"`
	Price     int    `json:"price"`
	Size      string `json:"size"`
	Quantity  int    `json:"quantity"`
	Image     string `json:"image"`
}

type Order struct {
	ID          int         `json:"id"`
	OrderNumber string      `json:"orderNumber"`
	UserID      *int        `json:"userId,omitempty"`
	Email       string      `json:"email"`
	FirstName   string      `json:"firstName"`
	LastName    string      `json:"lastName"`
	Phone       string      `json:"phone"`
	Country     string      `json:"country"`
	City        string      `json:"city"`
	Street      string      `json:"street"`
	Apartment   string      `json:"apartment"`
	PostalCode  string      `json:"postalCode"`
	Subtotal    int         `json:"subtotal"`
	Total       int         `json:"total"`
	Status      string      `json:"status"`
	CreatedAt   string      `json:"createdAt"`
	Items       []OrderItem `json:"items"`
}

// что приходит от frontend
type CreateOrderRequest struct {
	Email      string            `json:"email"`
	FirstName  string            `json:"firstName"`
	LastName   string            `json:"lastName"`
	Phone      string            `json:"phone"`
	Country    string            `json:"country"`
	City       string            `json:"city"`
	Street     string            `json:"street"`
	Apartment  string            `json:"apartment"`
	PostalCode string            `json:"postalCode"`
	Items      []CreateOrderItem `json:"items"`
}

type CreateOrderItem struct {
	ProductID int    `json:"productId"`
	Size      string `json:"size"`
	Quantity  int    `json:"quantity"`
}
