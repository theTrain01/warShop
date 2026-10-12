import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LangContext";
import "./Header.css";

export default function Header() {
  const { count } = useCart();
  const { lang, setLang, t } = useLang();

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