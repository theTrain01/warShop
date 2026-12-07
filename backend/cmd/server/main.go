package main

import (
	"log"
	"net/http"
	"time"

	"warborn-east/backend/internal/database"
	"warborn-east/backend/internal/handlers"
	"warborn-east/backend/internal/middleware"
)

func main() {
	if err := database.Init("warborn.db"); err != nil {
		log.Fatalf("db init: %v", err)
	}
	log.Println("database ready")

	if err := database.Migrate(); err != nil {
		log.Fatalf("migrate: %v", err)
	}
	log.Println("migrations applied")

	if err := database.Seed(); err != nil {
		log.Fatalf("seed: %v", err)
	}
	log.Println("seed done")

	mux := http.NewServeMux()

	// health
	mux.HandleFunc("GET /api/health", handlers.Health)

	// products
	mux.HandleFunc("GET /api/products", handlers.ProductsList)
	mux.HandleFunc("GET /api/products/{id}", handlers.ProductByID)

	// auth
	mux.HandleFunc("POST /api/auth/register", handlers.Register)
	mux.HandleFunc("POST /api/auth/login", handlers.Login)
	mux.HandleFunc("POST /api/auth/logout", handlers.Logout)
	mux.HandleFunc("GET /api/auth/me", middleware.RequireAuth(handlers.Me))

	// orders
	mux.HandleFunc("POST /api/orders", middleware.OptionalAuth(handlers.CreateOrder))
	mux.HandleFunc("GET /api/orders/{number}",
		middleware.OptionalAuth(handlers.GetOrderByNumber))

	// admin
	mux.HandleFunc("GET /api/admin/orders",
		middleware.RequireAuth(middleware.RequireAdmin(handlers.AdminListOrders)))
	mux.HandleFunc("GET /api/admin/orders/stats",
		middleware.RequireAuth(middleware.RequireAdmin(handlers.AdminOrderStats)))
	mux.HandleFunc("PATCH /api/admin/orders/{id}/status",
		middleware.RequireAuth(middleware.RequireAdmin(handlers.AdminUpdateOrderStatus)))

	// me
	mux.HandleFunc("GET /api/me/orders",
		middleware.RequireAuth(handlers.MyOrders))
	mux.HandleFunc("PATCH /api/me/password",
		middleware.RequireAuth(handlers.ChangePassword))

	// admin products
	mux.HandleFunc("POST /api/admin/products",
		middleware.RequireAuth(middleware.RequireAdmin(handlers.CreateProduct)))
	mux.HandleFunc("PUT /api/admin/products/{id}",
		middleware.RequireAuth(middleware.RequireAdmin(handlers.UpdateProduct)))
	mux.HandleFunc("DELETE /api/admin/products/{id}",
		middleware.RequireAuth(middleware.RequireAdmin(handlers.DeleteProduct)))
	mux.HandleFunc("GET /api/admin/products/{id}",
		middleware.RequireAuth(middleware.RequireAdmin(handlers.AdminGetProduct)))

	handler := middleware.CORS("http://127.0.0.1:5173")(mux)

	srv := &http.Server{
		Addr:         ":8080",
		Handler:      handler,
		ReadTimeout:  10 * time.Second,
		WriteTimeout: 10 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	log.Println("listening on http://localhost:8080")
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("server: %v", err)
	}
}
