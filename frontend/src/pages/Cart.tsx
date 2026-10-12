import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LangContext";
import "./Cart.css";

export default function Cart() {
  const { items, count, total, updateQty, remove } = useCart();
  const { t } = useLang();

  const formattedCount = String(count).padStart(2, "0");

  if (items.length === 0) {
    return (
      <div className="cart cart--empty">
        <div className="cart__empty">
          <h1 className="cart__empty-title">{t("cart.empty_title")}</h1>
          <p className="cart__empty-text">{t("cart.empty_text")}</p>
          <Link to="/shop" className="cart__empty-link">
            {t("cart.continue")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <header className="cart__head">
        <h1 className="cart__title">
          {t("cart.title")}{" "}
          <span className="cart__count">({formattedCount})</span>
        </h1>
        <Link to="/shop" className="cart__continue">
          {t("cart.continue")}
        </Link>
      </header>

      <div className="cart__layout">
        <div className="cart__list">
          {items.map((item) => (
            <article
              key={`${item.productId}-${item.size}`}
              className="cart-item"
            >
              <Link
                to={`/product/${item.productId}`}
                className="cart-item__image"
              >
                <img src={item.image} alt={item.name} />
              </Link>

              <div className="cart-item__info">
                <Link
                  to={`/product/${item.productId}`}
                  className="cart-item__name"
                >
                  {item.name}
                </Link>

                <div className="cart-item__meta">
                  {item.size && (
                    <span className="cart-item__meta-item">
                      <span className="cart-item__meta-label">
                        {t("cart.size")}
                      </span>
                      {item.size}
                    </span>
                  )}
                </div>

                <div className="cart-item__price-unit">
                  {item.price.toLocaleString("ru-RU")} {t("cart.per_item")}
                </div>
              </div>

              <div className="cart-item__controls">
                <div className="cart-item__qty">
                  <button
                    onClick={() =>
                      updateQty(item.productId, item.size, item.qty - 1)
                    }
                    aria-label="minus"
                  >
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() =>
                      updateQty(item.productId, item.size, item.qty + 1)
                    }
                    aria-label="plus"
                  >
                    +
                  </button>
                </div>

                <span className="cart-item__subtotal">
                  {(item.price * item.qty).toLocaleString("ru-RU")} ₽
                </span>

                <button
                  className="cart-item__remove"
                  onClick={() => remove(item.productId, item.size)}
                >
                  {t("cart.remove")}
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart__summary">
          <h2 className="cart__summary-title">{t("cart.summary")}</h2>

          <div className="cart__summary-row">
            <span>
              {t("cart.items")} ({count})
            </span>
            <span>{total.toLocaleString("ru-RU")} ₽</span>
          </div>

          <div className="cart__summary-row cart__summary-row--muted">
            <span>{t("cart.shipping")}</span>
            <span>{t("cart.shipping_later")}</span>
          </div>

          <div className="cart__summary-total">
            <span>{t("cart.total")}</span>
            <span className="cart__summary-total-sum">
              {total.toLocaleString("ru-RU")} ₽
            </span>
          </div>

          <Link to="/checkout" className="cart__checkout">
            {t("cart.checkout")}
          </Link>
        </aside>
      </div>
    </div>
  );
}