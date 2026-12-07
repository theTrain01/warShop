import { useState } from "react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import { meApi } from "../api/me";
import type { Order } from "../api/orders";
import { ApiError } from "../api/client";
import type { TranslationKey } from "../i18n/translations";
import "./Profile.css";

type Tab = "orders" | "settings";

export default function Profile() {
  const { user, loading } = useAuth();
  const { t } = useLang();
  const [tab, setTab] = useState<Tab>("orders");

  if (loading) {
    return <div className="profile profile--loading">...</div>;
  }

  if (!user) {
    return (
      <div className="profile profile--empty">
        <div className="profile__empty-box">
          <h1 className="profile__empty-title">{t("profile.need_login")}</h1>
          <Link to="/login" className="profile__empty-link">
            {t("auth.sign_in")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile">
      <header className="profile__head">
        <h1 className="profile__title">{t("profile.title")}</h1>
        <span className="profile__username">{user.username}</span>
      </header>

      <div className="profile__tabs">
        <button
          className={"profile__tab" + (tab === "orders" ? " active" : "")}
          onClick={() => setTab("orders")}
        >
          {t("profile.tab_orders")}
        </button>
        <button
          className={"profile__tab" + (tab === "settings" ? " active" : "")}
          onClick={() => setTab("settings")}
        >
          {t("profile.tab_settings")}
        </button>
      </div>

      <div className="profile__content">
        {tab === "orders" ? <OrdersTab /> : <SettingsTab />}
      </div>
    </div>
  );
}

/* ---------- ORDERS ---------- */

function OrdersTab() {
  const { t, lang } = useLang();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    meApi
      .orders()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="profile__loading">...</div>;
  if (orders.length === 0) {
    return (
      <div className="profile__empty-list">
        <p>{t("profile.no_orders")}</p>
        <Link to="/shop" className="profile__link">
          {t("cart.continue")}
        </Link>
      </div>
    );
  }

  return (
    <div className="profile__orders">
      {orders.map((o) => (
        <Link
          key={o.id}
          to={`/order/${o.orderNumber}`}
          className="profile-order"
        >
          <div className="profile-order__main">
            <span className="profile-order__number">{o.orderNumber}</span>
            <span className="profile-order__date">
              {new Date(o.createdAt).toLocaleString(
                lang === "ru" ? "ru-RU" : "en-US",
                { dateStyle: "short", timeStyle: "short" }
              )}
            </span>
          </div>

          <span className="profile-order__total">
            {o.total.toLocaleString("ru-RU")} ₽
          </span>

          <span
            className={
              "profile-order__status profile-order__status--" + o.status
            }
          >
            {t(`admin.status.${o.status}` as TranslationKey)}
          </span>

          <span className="profile-order__arrow">→</span>
        </Link>
      ))}
    </div>
  );
}

/* ---------- SETTINGS ---------- */

function SettingsTab() {
  const { t } = useLang();
  const { user, logout } = useAuth();

  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!user) return null;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSuccess(false);

    const errs: Record<string, string> = {};
    if (!oldPw) errs.oldPw = t("profile.err.old_required");
    if (!newPw) errs.newPw = t("profile.err.new_required");
    else if (newPw.length < 8) errs.newPw = t("profile.err.new_short");
    if (confirm !== newPw) errs.confirm = t("profile.err.mismatch");
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setBusy(true);
    try {
      await meApi.changePassword(oldPw, newPw);
      setSuccess(true);
      setOldPw("");
      setNewPw("");
      setConfirm("");
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      let code: TranslationKey = "profile.err.unknown";
      if (err instanceof ApiError) {
        if (err.code === "invalid_password") code = "profile.err.wrong_old";
        else if (err.code === "weak_password") code = "profile.err.new_short";
        else if (err.code === "same_password") code = "profile.err.same";
      }
      setErrors({ form: t(code) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="profile__settings">
      <div className="profile-info">
        <div className="profile-info__row">
          <span className="profile-info__label">{t("profile.email")}</span>
          <span className="profile-info__value">{user.email}</span>
        </div>
        <div className="profile-info__row">
          <span className="profile-info__label">{t("profile.username")}</span>
          <span className="profile-info__value">{user.username}</span>
        </div>
      </div>

      <form className="profile-form" onSubmit={onSubmit} noValidate>
        <h2 className="profile-form__title">{t("profile.change_password")}</h2>

        <div className="profile-field">
          <label className="profile-field__label" htmlFor="oldPw">
            {t("profile.old_password")}
          </label>
          <div className="profile-field__pw">
            <input
              id="oldPw"
              type={showPw ? "text" : "password"}
              className={"profile-field__input" + (errors.oldPw ? " error" : "")}
              value={oldPw}
              onChange={(e) => setOldPw(e.target.value)}
              autoComplete="current-password"
              disabled={busy}
            />
            <button
              type="button"
              className="profile-field__toggle"
              onClick={() => setShowPw((v) => !v)}
            >
              {showPw ? t("auth.hide_password") : t("auth.show_password")}
            </button>
          </div>
          {errors.oldPw && <span className="profile-field__error">{errors.oldPw}</span>}
        </div>

        <div className="profile-field">
          <label className="profile-field__label" htmlFor="newPw">
            {t("profile.new_password")}
          </label>
          <input
            id="newPw"
            type={showPw ? "text" : "password"}
            className={"profile-field__input" + (errors.newPw ? " error" : "")}
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            autoComplete="new-password"
            disabled={busy}
          />
          {errors.newPw && <span className="profile-field__error">{errors.newPw}</span>}
        </div>

        <div className="profile-field">
          <label className="profile-field__label" htmlFor="confirm">
            {t("auth.confirm_password")}
          </label>
          <input
            id="confirm"
            type={showPw ? "text" : "password"}
            className={"profile-field__input" + (errors.confirm ? " error" : "")}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            disabled={busy}
          />
          {errors.confirm && <span className="profile-field__error">{errors.confirm}</span>}
        </div>

        {errors.form && <div className="profile-form__error">{errors.form}</div>}
        {success && <div className="profile-form__success">{t("profile.saved")}</div>}

        <button type="submit" className="profile-form__submit" disabled={busy}>
          {busy ? "..." : t("profile.save_password")}
        </button>
      </form>

      <div className="profile-danger">
        <button className="profile-danger__btn" onClick={logout}>
          {t("auth.sign_out")}
        </button>
      </div>
    </div>
  );
}