import { createContext, ReactNode, useState } from "react";

type LanguageContextType = {
  locale: string;
  setLocaleState: (lang: string) => void;
};

export const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState("en");

  return (
    <LanguageContext.Provider value={{ locale, setLocaleState }}>
      {children}
    </LanguageContext.Provider>
  );
}