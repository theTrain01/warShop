import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import { ApiError } from "../api/client";
import type { TranslationKey } from "../i18n/translations";
import "./Auth.css";

export default function Register() {
  const { register } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email.trim()) e.email = t("auth.err.email_required");
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = t("auth.err.email_invalid");

    if (!username.trim()) e.username = t("auth.err.username_required");
    else if (username.length < 3) e.username = t("auth.err.username_short");
    else if (username.length > 30) e.username = t("auth.err.username_long");
    else if (!/^[a-zA-Z0-9_-]+$/.test(username))
      e.username = t("auth.err.username_invalid");

    if (!password) e.password = t("auth.err.password_required");
    else if (password.length < 8) e.password = t("auth.err.password_short");
    if (confirm !== password) e.confirm = t("auth.err.password_mismatch");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      await register({
        email: email.trim().toLowerCase(),
        username: username.trim(),
        password,
      });
      navigate("/checkout");
    } catch (err) {
      let code: TranslationKey = "auth.err.unknown";
      if (err instanceof ApiError) {
        if (err.code === "email_exists") code = "auth.err.email_exists";
        else if (err.code === "username_exists") code = "auth.err.username_exists";
        else if (err.code === "weak_password") code = "auth.err.password_short";
        else if (err.code === "invalid_email") code = "auth.err.email_invalid";
        else if (err.code === "invalid_username") code = "auth.err.username_invalid";
      }
      setErrors({ form: t(code) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <div className="auth__box">
        <h1 className="auth__title">{t("auth.register_title")}</h1>

        <form className="auth__form" onSubmit={onSubmit} noValidate>
          <div className="auth__field">
            <label className="auth__label" htmlFor="email">
              {t("auth.email")}
            </label>
            <input
              id="email"
              type="email"
              className={"auth__input" + (errors.email ? " error" : "")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              disabled={busy}
            />
            {errors.email && <span className="auth__error">{errors.email}</span>}
          </div>

          <div className="auth__field">
            <label className="auth__label" htmlFor="username">
              {t("auth.username")}
            </label>
            <input
              id="username"
              type="text"
              className={"auth__input" + (errors.username ? " error" : "")}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              disabled={busy}
            />
            {errors.username && (
              <span className="auth__error">{errors.username}</span>
            )}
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
                autoComplete="new-password"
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

          <div className="auth__field">
            <label className="auth__label" htmlFor="confirm">
              {t("auth.confirm_password")}
            </label>
            <input
              id="confirm"
              type={showPw ? "text" : "password"}
              className={"auth__input" + (errors.confirm ? " error" : "")}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              disabled={busy}
            />
            {errors.confirm && (
              <span className="auth__error">{errors.confirm}</span>
            )}
          </div>

          {errors.form && <div className="auth__error-form">{errors.form}</div>}

          <button type="submit" className="auth__submit" disabled={busy}>
            {busy ? "..." : t("auth.create")}
          </button>
        </form>

        <div className="auth__links">
          <Link to="/login" className="auth__link">
            {t("auth.already_member")}
          </Link>
          <Link to="/" className="auth__link auth__link--muted">
            {t("auth.back_to_shop")}
          </Link>
        </div>
      </div>
    </div>
  );
}