import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import "./Admin.css";

export default function Admin() {
  const { user, loading } = useAuth();
  const { t } = useLang();
  const [notifPerm, setNotifPerm] = useState<NotificationPermission>(
    typeof Notification !== "undefined" ? Notification.permission : "denied"
  );

  if (loading) {
    return <div className="admin admin--loading">...</div>;
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="admin admin--forbidden">
        <div className="admin__forbidden">
          <h1 className="admin__forbidden-code">403</h1>
          <p className="admin__forbidden-text">{t("admin.forbidden")}</p>
          <Link to="/" className="admin__forbidden-link">
            {t("auth.back_to_shop")}
          </Link>
        </div>
      </div>
    );
  }

  const requestNotifications = async () => {
    if (!("Notification" in window)) return;
    const result = await Notification.requestPermission();
    setNotifPerm(result);
  };

  return (
    <div className="admin">
      <header className="admin__head">
        <h1 className="admin__title">{t("admin.title")}</h1>
        <span className="admin__welcome">
          {t("admin.welcome")} {user.username}
        </span>
      </header>

      {notifPerm !== "granted" && (
        <div className="admin__notice">
          <span className="admin__notice-text">
            {notifPerm === "denied"
              ? t("admin.notif_denied")
              : t("admin.notif_ask")}
          </span>
          {notifPerm !== "denied" && (
            <button
              className="admin__notice-btn"
              onClick={requestNotifications}
            >
              {t("admin.notif_enable")}
            </button>
          )}
        </div>
      )}

      <div className="admin__grid">
        <Link to="/admin/orders" className="admin__card">
          <span className="admin__card-label">{t("admin.card_orders")}</span>
          <span className="admin__card-arrow">→</span>
        </Link>

        <Link to="/admin/products" className="admin__card">
          <span className="admin__card-label">{t("admin.card_products")}</span>
          <span className="admin__card-arrow">→</span>
        </Link>
      </div>
    </div>
  );
}