import { createContext } from "react";
import type { Lang, TranslationKey } from "../i18n/translations";

export interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
}

export const LangContext = createContext<LangContextType | null>(null);