package orders

import (
	"crypto/rand"
	"encoding/hex"
	"strings"
)

// GenerateOrderNumber создаёт номер вида WE-A1B2C3D4
// Длина и hex-алфавит дают 4 миллиарда вариантов — практически неугадываемо
func GenerateOrderNumber() (string, error) {
	b := make([]byte, 4)
	if _, err := rand.Read(b); err != nil {
		return "", err
	}
	return "WE-" + strings.ToUpper(hex.EncodeToString(b)), nil
}
