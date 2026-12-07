import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminApi, type OrderStatus } from "../api/admin";
import type { Order } from "../api/orders";
import { useLang } from "../context/LangContext";
import "./AdminOrders.css";

const STATUSES: (OrderStatus | "all")[] = [
  "all", "new", "paid", "shipped", "done", "cancelled",
];

export default function AdminOrders() {
  const { t, lang } = useLang();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    adminApi
      .orders(filter === "all" ? undefined : { status: filter })
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [filter]);

  const changeStatus = async (id: number, status: OrderStatus) => {
    await adminApi.updateStatus(id, status);
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  return (
    <div className="admin-orders">
      <header className="admin-orders__head">
        <div>
          <Link to="/admin" className="admin-orders__back">
            ← {t("admin.title")}
          </Link>
          <h1 className="admin-orders__title">{t("admin.card_orders")}</h1>
        </div>

        <div className="admin-orders__tabs">
          {STATUSES.map((s) => (
            <button
              key={s}
              className={
                "admin-orders__tab" + (filter === s ? " active" : "")
              }
              onClick={() => setFilter(s)}
            >
              {t(`admin.status.${s}` as const)}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <div className="admin-orders__loading">...</div>
      ) : orders.length === 0 ? (
        <div className="admin-orders__empty">{t("admin.orders_empty")}</div>
      ) : (
        <div className="admin-orders__list">
          {orders.map((o) => (
            <div key={o.id} className="order-row">
              <div className="order-row__main">
                <span className="order-row__number">{o.orderNumber}</span>
                <span className="order-row__date">
                  {new Date(o.createdAt).toLocaleString(
                    lang === "ru" ? "ru-RU" : "en-US",
                    { dateStyle: "short", timeStyle: "short" }
                  )}
                </span>
              </div>

              <div className="order-row__customer">
                <span className="order-row__name">
                  {o.firstName} {o.lastName}
                </span>
                <span className="order-row__email">{o.email}</span>
              </div>

              <span className="order-row__total">
                {o.total.toLocaleString("ru-RU")} ₽
              </span>

              <select
                className={"order-row__status order-row__status--" + o.status}
                value={o.status}
                onChange={(e) =>
                  changeStatus(o.id, e.target.value as OrderStatus)
                }
              >
                <option value="new">{t("admin.status.new")}</option>
                <option value="paid">{t("admin.status.paid")}</option>
                <option value="shipped">{t("admin.status.shipped")}</option>
                <option value="done">{t("admin.status.done")}</option>
                <option value="cancelled">{t("admin.status.cancelled")}</option>
              </select>

              <Link
                to={`/order/${o.orderNumber}`}
                className="order-row__view"
                target="_blank"
                rel="noreferrer"
              >
                →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}