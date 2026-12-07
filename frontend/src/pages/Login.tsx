import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import { ApiError } from "../api/client";
import type { TranslationKey } from "../i18n/translations";
import "./Auth.css";

export default function Login() {
  const { login } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();

  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!loginValue.trim()) e.login = t("auth.err.login_required");
    if (!password) e.password = t("auth.err.password_required");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      // шлём на backend в поле "email" — он сам понимает email это или username
      await login({ email: loginValue.trim(), password });
      navigate("/checkout");
    } catch (err) {
      const code =
        err instanceof ApiError && err.code === "invalid_credentials"
          ? "auth.err.invalid_credentials"
          : "auth.err.unknown";
      setErrors({ form: t(code as TranslationKey) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <div className="auth__box">
        <h1 className="auth__title">{t("auth.login_title")}</h1>

        <form className="auth__form" onSubmit={onSubmit} noValidate>
          <div className="auth__field">
            <label className="auth__label" htmlFor="login">
              {t("auth.email_or_username")}
            </label>
            <input
              id="login"
              type="text"
              className={"auth__input" + (errors.login ? " error" : "")}
              value={loginValue}
              onChange={(e) => setLoginValue(e.target.value)}
              autoComplete="username"
              disabled={busy}
            />
            {errors.login && <span className="auth__error">{errors.login}</span>}
          </div>

          <div className="auth__field">
            <label className="auth__label" htmlFor="password">
              {t("auth.password")}
            </label>
            <div className="auth__pw-wrap">
              <input
                id="password"
                type={showPw ? "text" : "password"}
                className={"auth__input" + (errors.password ? " error" : "")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                disabled={busy}
              />
              <button
                type="button"
                className="auth__pw-toggle"
                onClick={() => setShowPw((v) => !v)}
              >
                {showPw ? t("auth.hide_password") : t("auth.show_password")}
              </button>
            </div>
            {errors.password && (
              <span className="auth__error">{errors.password}</span>
            )}
          </div>

          {errors.form && <div className="auth__error-form">{errors.form}</div>}

          <button type="submit" className="auth__submit" disabled={busy}>
            {busy ? "..." : t("auth.sign_in")}
          </button>
        </form>

        <div className="auth__links">
          <Link to="/register" className="auth__link">
            {t("auth.no_account")}
          </Link>
          <Link to="/" className="auth__link auth__link--muted">
            {t("auth.back_to_shop")}
          </Link>
        </div>
      </div>
    </div>
  );
}