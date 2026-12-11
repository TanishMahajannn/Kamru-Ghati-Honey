import { useEffect } from "react";
import { Outlet, useLocation, useParams, Navigate } from "react-router-dom";
import { Toaster } from "../ui/sonner";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { StickyWhatsAppFab } from "../StickyWhatsAppFab";
import { LocaleProvider, isLocale, useLocale } from "../../i18n/LocaleContext";
import { getProductBySlug } from "../../data/products";

function DocumentTitle() {
    const { pathname } = useLocation();
    const { locale, t } = useLocale();

    useEffect(() => {
        const brand = locale === "hi" ? "कामरू घाटी हनी" : "Kamru Ghati Honey";
        const rest = pathname.replace(/^\/(en|hi)/, "").replace(/\/+$/, "");

        let pageTitle = "";
        if (!rest) {
            document.title =
                locale === "hi"
                    ? "कामरू घाटी हनी — हिमालयी शहद, छोटी काशी, मंडी (हि.प्र.) · स्थापना 2020"
                    : "Kamru Ghati Honey — Himalayan Honey, Choti Kashi, Mandi (H.P.) · Est. 2020";
            return;
        }
        if (rest === "/products") pageTitle = t.productsPage.title;
        else if (rest.startsWith("/products/")) {
            const product = getProductBySlug(rest.replace("/products/", ""));
            pageTitle = product ? product.name[locale] : t.detail.notFoundTitle;
        } else if (rest === "/about") pageTitle = t.nav.about;
        else if (rest === "/wholesale") pageTitle = t.wholesale.overline;
        else if (rest === "/contact") pageTitle = t.nav.contact;
        else if (rest.startsWith("/policies/")) {
            const key = rest.replace("/policies/", "");
            pageTitle = t.policies.pages[key]?.title || t.notFound.title;
        } else {
            pageTitle = t.notFound.title;
        }

        document.title = `${pageTitle} — ${brand}`;
    }, [pathname, locale, t]);

    return null;
}

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);
    return null;
}

function AnnouncementStrip() {
    const { t } = useLocale();
    return (
        <div className="bg-gold px-4 py-1.5 text-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white" data-testid="announcement-strip">
            {t.announcement}
        </div>
    );
}

function Shell() {
    return (
        <div className="flex min-h-screen flex-col">
            <DocumentTitle />
            <ScrollToTop />
            <AnnouncementStrip />
            <Navbar />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
            <StickyWhatsAppFab />
            <Toaster position="bottom-center" richColors />
        </div>
    );
}

export function LocaleShell() {
    const { locale } = useParams();
    if (!isLocale(locale)) {
        return <Navigate to="/en" replace />;
    }
    return (
        <LocaleProvider locale={locale}>
            <Shell />
        </LocaleProvider>
    );
}
