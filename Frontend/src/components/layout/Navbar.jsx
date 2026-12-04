import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Languages } from "lucide-react";
import { Logo } from "../Logo";
import { localePath, otherLocale, useLocale } from "../../i18n/LocaleContext";

export function Navbar() {
    const { locale, t } = useLocale();
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const links = [
        { to: localePath(locale), label: t.nav.home, testid: "nav-home" },
        { to: localePath(locale, "/products"), label: t.nav.products, testid: "nav-products" },
        { to: localePath(locale, "/about"), label: t.nav.about, testid: "nav-about" },
        { to: localePath(locale, "/wholesale"), label: t.nav.wholesale, testid: "nav-wholesale" },
        { to: localePath(locale, "/contact"), label: t.nav.contact, testid: "nav-contact" },
    ];

    const switchLanguage = () => {
        const next = otherLocale(locale);
        const rest = location.pathname.replace(/^\/(en|hi)/, "");
        navigate(`/${next}${rest}${location.search}${location.hash}`);
        setOpen(false);
    };

    return (
        <header className="sticky top-0 z-30 border-b border-line/70 bg-cream/85 backdrop-blur-md">
            <nav className="container-x flex h-16 items-center justify-between gap-4" aria-label="Main">
                <Link to={localePath(locale)} aria-label="Kamru Ghati Honey — home">
                    <Logo compact />
                </Link>

                <div className="hidden items-center gap-1 md:flex">
                    {links.map((l) => (
                        <NavLink
                            key={l.testid}
                            to={l.to}
                            end={l.to === localePath(locale)}
                            data-testid={l.testid}
                            className={({ isActive }) =>
                                `rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                                    isActive
                                        ? "bg-forest text-cream"
                                        : "text-earth hover:bg-cream-dark hover:text-forest"
                                }`
                            }
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={switchLanguage}
                        data-testid="language-switcher-button"
                        className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-forest transition-colors duration-300 hover:border-gold hover:text-gold"
                        aria-label={locale === "en" ? "Switch to Hindi" : "Switch to English"}
                    >
                        <Languages className="h-3.5 w-3.5" />
                        {locale === "en" ? "हिंदी" : "EN"}
                    </button>
                    <button
                        type="button"
                        data-testid="mobile-menu-button"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-forest md:hidden"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-label={open ? "Close menu" : "Open menu"}
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </nav>

            {open && (
                <div className="border-t border-line bg-cream md:hidden" data-testid="mobile-menu">
                    <div className="container-x flex flex-col gap-1 py-4">
                        {links.map((l) => (
                            <NavLink
                                key={l.testid}
                                to={l.to}
                                end={l.to === localePath(locale)}
                                data-testid={`${l.testid}-mobile`}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) =>
                                    `rounded-xl px-4 py-3 text-base font-medium ${
                                        isActive ? "bg-forest text-cream" : "text-earth"
                                    }`
                                }
                            >
                                {l.label}
                            </NavLink>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
