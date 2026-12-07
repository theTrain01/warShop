package auth

import "context"

type ctxKey int

const userCtxKey ctxKey = iota

func WithUser(ctx context.Context, userID int) context.Context {
	return context.WithValue(ctx, userCtxKey, userID)
}

func UserFromContext(ctx context.Context) (int, bool) {
	v, ok := ctx.Value(userCtxKey).(int)
	return v, ok
}
