package database

import (
	"database/sql"
	"fmt"

	_ "modernc.org/sqlite"
)

var DB *sql.DB

func Init(path string) error {
	db, err := sql.Open("sqlite", path+"?_pragma=foreign_keys(1)&_pragma=journal_mode(WAL)")
	if err != nil {
		return fmt.Errorf("open: %w", err)
	}
	if err := db.Ping(); err != nil {
		return fmt.Errorf("ping: %w", err)
	}
	DB = db
	return nil
}
