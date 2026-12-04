import { createContext, useContext, useEffect, useMemo } from "react";
import { LOCALES, DEFAULT_LOCALE, messages } from "./messages";

const LocaleContext = createContext({ locale: DEFAULT_LOCALE, t: messages[DEFAULT_LOCALE] });

export function isLocale(value) {
    return LOCALES.includes(value);
}

export function localePath(locale, path = "") {
    return `/${locale}${path}`;
}

export function otherLocale(locale) {
    return locale === "en" ? "hi" : "en";
}

export function rememberLocale(locale) {
    try {
        localStorage.setItem("kgh-locale", locale);
    } catch {}
}

export function recalledLocale() {
    try {
        const saved = localStorage.getItem("kgh-locale");
        return isLocale(saved) ? saved : DEFAULT_LOCALE;
    } catch {
        return DEFAULT_LOCALE;
    }
}

export function LocaleProvider({ locale, children }) {
    const value = useMemo(() => ({ locale, t: messages[locale] }), [locale]);

    useEffect(() => {
        document.documentElement.lang = locale;
        rememberLocale(locale);
    }, [locale]);

    return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
    return useContext(LocaleContext);
}
