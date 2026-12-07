import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LangContext";
import { ordersApi } from "../api/orders";
import { ApiError } from "../api/client";
import type { TranslationKey } from "../i18n/translations";
import "./Checkout.css";

interface FormData {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  country: string;
  city: string;
  street: string;
  apartment: string;
  postalCode: string;
}

const emptyForm: FormData = {
  email: "",
  phone: "",
  firstName: "",
  lastName: "",
  country: "",
  city: "",
  street: "",
  apartment: "",
  postalCode: "",
};

export default function Checkout() {
  const { items, count, total, clear } = useCart();
  const { t } = useLang();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const update = (key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (!form.email.trim()) next.email = t("valid.email_required");
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      next.email = t("valid.email_invalid");
    if (!form.firstName.trim()) next.firstName = t("valid.first_required");
    if (!form.lastName.trim()) next.lastName = t("valid.last_required");
    if (!form.country.trim()) next.country = t("valid.country_required");
    if (!form.city.trim()) next.city = t("valid.city_required");
    if (!form.street.trim()) next.street = t("valid.street_required");
    if (!form.postalCode.trim()) next.postalCode = t("valid.postal_required");
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setGlobalError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await ordersApi.create({
        email: form.email.trim().toLowerCase(),
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        phone: form.phone.trim(),
        country: form.country.trim(),
        city: form.city.trim(),
        street: form.street.trim(),
        apartment: form.apartment.trim(),
        postalCode: form.postalCode.trim(),
        items: items.map((i) => ({
          productId: i.productId,
          size: i.size,
          quantity: i.qty,
        })),
      });

      clear();
      navigate(`/order/${res.orderNumber}`);
    } catch (err) {
      let code: TranslationKey = "checkout.err_unknown";
      if (err instanceof ApiError) {
        if (err.code === "product_not_found") code = "checkout.err_product_gone";
        else if (err.code === "empty_cart") code = "checkout.err_empty";
      }
      setGlobalError(t(code));
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------- EMPTY ---------- */
  if (items.length === 0) {
    return (
      <div className="checkout checkout--empty">
        <div className="checkout__empty">
          <h1 className="checkout__empty-title">{t("checkout.empty_title")}</h1>
          <p className="checkout__empty-text">{t("checkout.empty_text")}</p>
          <Link to="/shop" className="checkout__empty-link">
            {t("cart.continue")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <header className="checkout__head">
        <div className="checkout__steps">
          <Link to="/cart" className="checkout__step">
            {t("nav.cart")}
          </Link>
          <span className="checkout__step-sep">/</span>
          <span className="checkout__step checkout__step--active">
            {t("checkout.title")}
          </span>
        </div>

        <h1 className="checkout__title">{t("checkout.title")}</h1>
        <p className="checkout__subtitle">{t("checkout.subtitle")}</p>
      </header>

      <form className="checkout__layout" onSubmit={handleSubmit} noValidate>
        <div className="checkout__form">
          <section className="checkout__section">
            <h2 className="checkout__section-title">
              {t("checkout.contact")}
            </h2>

            <div className="field">
              <label className="field__label" htmlFor="email">
                {t("checkout.email")}
              </label>
              <input
                id="email"
                type="email"
                className={"field__input" + (errors.email ? " error" : "")}
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                autoComplete="email"
                disabled={submitting}
              />
              {errors.email && (
                <span className="field__error">{errors.email}</span>
              )}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="phone">
                {t("checkout.phone")}{" "}
                <span className="field__optional">
                  {t("checkout.optional")}
                </span>
              </label>
              <input
                id="phone"
                type="tel"
                className="field__input"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                autoComplete="tel"
                disabled={submitting}
              />
            </div>
          </section>

          <section className="checkout__section">
            <h2 className="checkout__section-title">
              {t("checkout.shipping_address")}
            </h2>

            <div className="field__row">
              <div className="field">
                <label className="field__label" htmlFor="firstName">
                  {t("checkout.first_name")}
                </label>
                <input
                  id="firstName"
                  className={
                    "field__input" + (errors.firstName ? " error" : "")
                  }
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  autoComplete="given-name"
                  disabled={submitting}
                />
                {errors.firstName && (
                  <span className="field__error">{errors.firstName}</span>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="lastName">
                  {t("checkout.last_name")}
                </label>
                <input
                  id="lastName"
                  className={
                    "field__input" + (errors.lastName ? " error" : "")
                  }
                  value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  autoComplete="family-name"
                  disabled={submitting}
                />
                {errors.lastName && (
                  <span className="field__error">{errors.lastName}</span>
                )}
              </div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="country">
                {t("checkout.country")}
              </label>
              <input
                id="country"
                className={"field__input" + (errors.country ? " error" : "")}
                value={form.country}
                onChange={(e) => update("country", e.target.value)}
                autoComplete="country-name"
                disabled={submitting}
              />
              {errors.country && (
                <span className="field__error">{errors.country}</span>
              )}
            </div>

            <div className="field__row">
              <div className="field">
                <label className="field__label" htmlFor="city">
                  {t("checkout.city")}
                </label>
                <input
                  id="city"
                  className={"field__input" + (errors.city ? " error" : "")}
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  autoComplete="address-level2"
                  disabled={submitting}
                />
                {errors.city && (
                  <span className="field__error">{errors.city}</span>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="postalCode">
                  {t("checkout.postal_code")}
                </label>
                <input
                  id="postalCode"
                  className={
                    "field__input" + (errors.postalCode ? " error" : "")
                  }
                  value={form.postalCode}
                  onChange={(e) => update("postalCode", e.target.value)}
                  autoComplete="postal-code"
                  disabled={submitting}
                />
                {errors.postalCode && (
                  <span className="field__error">{errors.postalCode}</span>
                )}
              </div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="street">
                {t("checkout.street")}
              </label>
              <input
                id="street"
                className={"field__input" + (errors.street ? " error" : "")}
                value={form.street}
                onChange={(e) => update("street", e.target.value)}
                autoComplete="street-address"
                disabled={submitting}
              />
              {errors.street && (
                <span className="field__error">{errors.street}</span>
              )}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="apartment">
                {t("checkout.apartment")}{" "}
                <span className="field__optional">
                  {t("checkout.optional")}
                </span>
              </label>
              <input
                id="apartment"
                className="field__input"
                value={form.apartment}
                onChange={(e) => update("apartment", e.target.value)}
                disabled={submitting}
              />
            </div>
          </section>

          <section className="checkout__section">
            <h2 className="checkout__section-title">
              {t("checkout.delivery_method")}
            </h2>

            <label className="delivery">
              <input
                type="radio"
                name="delivery"
                defaultChecked
                className="delivery__radio"
              />
              <div className="delivery__body">
                <div className="delivery__head">
                  <span className="delivery__name">
                    {t("checkout.standard_delivery")}
                  </span>
                  <span className="delivery__cost">
                    {t("checkout.calculated_later")}
                  </span>
                </div>
                <span className="delivery__note">
                  {t("checkout.delivery_note")}
                </span>
              </div>
            </label>
          </section>

          <section className="checkout__section">
            <h2 className="checkout__section-title">
              {t("checkout.payment")}
            </h2>

            <div className="payment-info">{t("checkout.payment_soon")}</div>
          </section>
        </div>

        <aside className="checkout__summary">
          <h2 className="checkout__summary-title">
            {t("checkout.summary")}
          </h2>

          <ul className="checkout__items">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.size}`}
                className="checkout-item"
              >
                <div className="checkout-item__image">
                  <img src={item.image} alt={item.name} />
                  <span className="checkout-item__qty">{item.qty}</span>
                </div>

                <div className="checkout-item__info">
                  <span className="checkout-item__name">{item.name}</span>
                  {item.size && (
                    <span className="checkout-item__meta">
                      {t("checkout.size_short")}: {item.size}
                    </span>
                  )}
                  <span className="checkout-item__unit">
                    {item.price.toLocaleString("ru-RU")} ₽ × {item.qty}
                  </span>
                </div>

                <span className="checkout-item__total">
                  {(item.price * item.qty).toLocaleString("ru-RU")} ₽
                </span>
              </li>
            ))}
          </ul>

          <div className="checkout__totals">
            <div className="checkout__total-row">
              <span>
                {t("checkout.subtotal")} ({count})
              </span>
              <span>{total.toLocaleString("ru-RU")} ₽</span>
            </div>

            <div className="checkout__total-row checkout__total-row--muted">
              <span>{t("checkout.shipping")}</span>
              <span>{t("checkout.calculated_later")}</span>
            </div>

            <div className="checkout__total-row checkout__total-row--grand">
              <span>{t("checkout.total")}</span>
              <span className="checkout__total-sum">
                {total.toLocaleString("ru-RU")} ₽
              </span>
            </div>
          </div>

          <Link to="/cart" className="checkout__back">
            {t("checkout.return")}
          </Link>

          {globalError && (
            <div className="checkout__global-error">{globalError}</div>
          )}

          <button
            type="submit"
            className="checkout__place"
            disabled={submitting}
          >
            {submitting ? "..." : t("checkout.place_order")}
          </button>
        </aside>
      </form>
    </div>
  );
}