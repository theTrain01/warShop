import { Link } from "react-router-dom";
import { useLang } from "../context/LangContext";
import "./Footer.css";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__name">WARBORN EAST</span>
          <span className="footer__slogan">{t("footer.slogan")}</span>
        </div>

        <nav className="footer__nav">
          <Link to="/about" className="footer__link">{t("footer.info")}</Link>
          <Link to="/about" className="footer__link">{t("footer.delivery")}</Link>
          <Link to="/about" className="footer__link">{t("footer.return")}</Link>
          <Link to="/about" className="footer__link">{t("footer.contacts")}</Link>
          <a href="https://t.me/warborn_east" target="_blank" rel="noreferrer" className="footer__link">
            TELEGRAM
          </a>
          <a href="https://instagram.com/warborn_east" target="_blank" rel="noreferrer" className="footer__link">
            INSTAGRAM
          </a>
        </nav>
      </div>

      <div className="footer__bottom">
        <span>{t("footer.rights")}</span>
      </div>
    </footer>
  );
}