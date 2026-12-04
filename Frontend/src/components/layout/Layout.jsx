import { useEffect } from "react";
import { Outlet, useLocation, useParams, Navigate } from "react-router-dom";
import { Toaster } from "../ui/sonner";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { StickyWhatsAppFab } from "../StickyWhatsAppFab";
import { LocaleProvider, isLocale, useLocale } from "../../i18n/LocaleContext";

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
