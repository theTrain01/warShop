import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ordersApi, type Order } from "../api/orders";
import { useLang } from "../context/LangContext";
import "./OrderSuccess.css";

export default function OrderSuccess() {
  const { number } = useParams<{ number: string }>();
  const { t, lang } = useLang();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!number) return;
    setLoading(true);
    ordersApi
      .get(number)
      .then(setOrder)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [number]);

  if (loading) {
    return (
      <div className="order-success">
        <div className="order-success__loading">...</div>
      </div>
    );
  }

  if (notFound || !order) {
    return (
      <div className="order-success">
        <div className="order-success__empty">
          <h1 className="order-success__title">{t("order.not_found")}</h1>
          <Link to="/shop" className="order-success__link">
            {t("cart.continue")}
          </Link>
        </div>
      </div>
    );
  }

  const date = new Date(order.createdAt).toLocaleString(
    lang === "ru" ? "ru-RU" : "en-US",
    { dateStyle: "long", timeStyle: "short" }
  );

  return (
    <div className="order-success">
      <header className="order-success__head">
        <div className="order-success__check">✓</div>
        <h1 className="order-success__title">{t("order.thanks")}</h1>
        <p className="order-success__subtitle">{t("order.confirmed")}</p>
      </header>

      <div className="order-success__info">
        <div className="order-success__row">
          <span className="order-success__label">{t("order.number")}</span>
          <span className="order-success__value order-success__value--mono">
            {order.orderNumber}
          </span>
        </div>
        <div className="order-success__row">
          <span className="order-success__label">{t("order.date")}</span>
          <span className="order-success__value">{date}</span>
        </div>
        <div className="order-success__row">
          <span className="order-success__label">{t("order.email")}</span>
          <span className="order-success__value">{order.email}</span>
        </div>
      </div>

      <div className="order-success__section">
        <h2 className="order-success__section-title">{t("order.items")}</h2>
        <ul className="order-success__items">
          {order.items.map((it) => (
            <li key={it.id} className="order-success__item">
              <div className="order-success__item-image">
                <img src={it.image} alt={it.name} />
                <span className="order-success__item-qty">{it.quantity}</span>
              </div>
              <div className="order-success__item-info">
                <span className="order-success__item-name">{it.name}</span>
                {it.size && (
                  <span className="order-success__item-meta">
                    {t("checkout.size_short")}: {it.size}
                  </span>
                )}
                <span className="order-success__item-unit">
                  {it.price.toLocaleString("ru-RU")} ₽ × {it.quantity}
                </span>
              </div>
              <span className="order-success__item-total">
                {(it.price * it.quantity).toLocaleString("ru-RU")} ₽
              </span>
            </li>
          ))}
        </ul>

        <div className="order-success__total">
          <span>{t("checkout.total")}</span>
          <span className="order-success__total-sum">
            {order.total.toLocaleString("ru-RU")} ₽
          </span>
        </div>
      </div>

      <div className="order-success__section">
        <h2 className="order-success__section-title">
          {t("order.shipping_address")}
        </h2>
        <p className="order-success__address">
          {order.firstName} {order.lastName}
          <br />
          {order.country}, {order.city}
          <br />
          {order.street}
          {order.apartment && `, ${order.apartment}`}
          <br />
          {order.postalCode}
          {order.phone && (
            <>
              <br />
              {order.phone}
            </>
          )}
        </p>
      </div>

      <div className="order-success__actions">
        <Link to="/shop" className="order-success__link">
          {t("cart.continue")}
        </Link>
      </div>
    </div>
  );
}