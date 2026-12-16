"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "ml";
const LanguageContext = createContext<{ lang: Language; toggle: () => void }>({ lang: "en", toggle: () => {} });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  useEffect(() => { const saved = localStorage.getItem("jobmee-language") as Language | null; if (saved) setLang(saved); }, []);
  const toggle = () => setLang(current => { const next = current === "en" ? "ml" : "en"; localStorage.setItem("jobmee-language", next); return next; });
  return <LanguageContext.Provider value={{ lang, toggle }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
