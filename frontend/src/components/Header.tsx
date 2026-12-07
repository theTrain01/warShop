import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LangContext";
import { useAuth } from "../context/AuthContext";
import { useNewOrdersCount } from "../hooks/useNewOrdersCount";
import "./Header.css";

export default function Header() {
  const { count } = useCart();
  const { lang, setLang, t } = useLang();
  const { user, logout } = useAuth();
  const newOrders = useNewOrdersCount();

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        <img src="/logo.svg" alt="WARBORN EAST" />
      </Link>

      <nav className="header__nav">
        <NavLink to="/" className="header__link">{t("nav.home")}</NavLink>
        <NavLink to="/shop" className="header__link">{t("nav.shop")}</NavLink>
        <NavLink to="/about" className="header__link">{t("nav.info")}</NavLink>
        <NavLink to="/cart" className="header__link">
          {t("nav.cart")}
          {count > 0 && <span className="header__badge"> ({count})</span>}
        </NavLink>

        {user ? (
          <div className="header__user">
            {user.role === "admin" && (
              <NavLink
                to="/admin"
                className="header__link header__link--admin"
              >
                ADMIN
                {newOrders > 0 && (
                  <span className="header__admin-badge">
                    {newOrders > 9 ? "9+" : newOrders}
                  </span>
                )}
              </NavLink>
            )}
            <NavLink to="/profile" className="header__email">
              {user.username}
            </NavLink>
            <button
              className="header__logout"
              onClick={logout}
              title={t("auth.sign_out")}
            >
              {t("auth.sign_out")}
            </button>
          </div>
        ) : (
          <NavLink to="/login" className="header__link">
            {t("auth.sign_in")}
          </NavLink>
        )}

        <div className="header__lang">
          <button
            className={lang === "ru" ? "header__lang-btn active" : "header__lang-btn"}
            onClick={() => setLang("ru")}
          >
            RU
          </button>
          <span className="header__lang-sep">/</span>
          <button
            className={lang === "en" ? "header__lang-btn active" : "header__lang-btn"}
            onClick={() => setLang("en")}
          >
            EN
          </button>
        </div>
      </nav>
    </header>
  );
}