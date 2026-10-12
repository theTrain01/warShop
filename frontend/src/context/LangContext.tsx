import { useContext, useEffect, useState, type ReactNode } from "react";
import {
  translations,
  type Lang,
  type TranslationKey,
} from "../i18n/translations";
import { LangContext } from "./lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem("warborn-lang");
    return saved === "en" ? "en" : "ru";
  });

  useEffect(() => {
    localStorage.setItem("warborn-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const t = (key: TranslationKey) => translations[lang][key] ?? key;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}