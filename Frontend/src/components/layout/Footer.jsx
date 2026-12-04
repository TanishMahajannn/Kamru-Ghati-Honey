import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { LogoMark } from "../Logo";
import { localePath, useLocale } from "../../i18n/LocaleContext";
import { BUSINESS, isWhatsAppConfigured, WHATSAPP_NUMBER } from "../../config";
import { buildWaUrl, genericMessage } from "../../lib/whatsapp";

export function Footer() {
    const { locale, t } = useLocale();
    const year = new Date().getFullYear();
    const waUrl = isWhatsAppConfigured ? buildWaUrl(WHATSAPP_NUMBER, genericMessage()) : null;

    const policyLinks = [
        { key: "privacy", label: t.policies.pages.privacy.title },
        { key: "terms", label: t.policies.pages.terms.title },
        { key: "shipping", label: t.policies.pages.shipping.title },
        { key: "refunds", label: t.policies.pages.refunds.title },
    ];

    return (
        <footer className="bg-forest-deep text-cream" data-testid="site-footer">
            <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-4">
                    <span className="flex items-center gap-3">
                        <LogoMark className="h-10 w-10" />
                        <span className="font-serif text-xl font-bold">Kamru Ghati Honey</span>
                    </span>
                    <p className="max-w-xs text-sm leading-relaxed text-cream/70">{t.footer.tagline}</p>
                </div>

                <nav aria-label={t.footer.explore}>
                    <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">
                        {t.footer.explore}
                    </h3>
                    <ul className="space-y-2.5 text-sm">
                        <li><Link className="text-cream/80 transition-colors hover:text-gold" to={localePath(locale, "/products")} data-testid="footer-products-link">{t.nav.products}</Link></li>
                        <li><Link className="text-cream/80 transition-colors hover:text-gold" to={localePath(locale, "/about")} data-testid="footer-about-link">{t.nav.about}</Link></li>
                        <li><Link className="text-cream/80 transition-colors hover:text-gold" to={localePath(locale, "/wholesale")} data-testid="footer-wholesale-link">{t.nav.wholesale}</Link></li>
                    </ul>
                </nav>

                <nav aria-label={t.footer.policies}>
                    <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">
                        {t.footer.policies}
                    </h3>
                    <ul className="space-y-2.5 text-sm">
                        {policyLinks.map((p) => (
                            <li key={p.key}>
                                <Link
                                    className="text-cream/80 transition-colors hover:text-gold"
                                    to={localePath(locale, `/policies/${p.key}`)}
                                    data-testid={`footer-policy-${p.key}`}
                                >
                                    {p.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">
                        {t.footer.contact}
                    </h3>
                    <ul className="space-y-2.5 text-sm text-cream/80">
                        <li className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                            {t.contact.addressValue}
                        </li>
                        {BUSINESS.phone && (
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 shrink-0 text-gold" />
                                <a href={`tel:${BUSINESS.phone}`} className="transition-colors hover:text-gold">{BUSINESS.phone}</a>
                            </li>
                        )}
                        {BUSINESS.email && (
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 shrink-0 text-gold" />
                                <a href={`mailto:${BUSINESS.email}`} className="transition-colors hover:text-gold">{BUSINESS.email}</a>
                            </li>
                        )}
                        {waUrl && (
                            <li>
                                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-gold underline-offset-4 transition-colors hover:text-cream" data-testid="footer-whatsapp-link">
                                    WhatsApp
                                </a>
                            </li>
                        )}
                    </ul>
                </div>
            </div>

            <div className="border-t border-cream/10">
                <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/50 sm:flex-row">
                    <span>© {year} Kamru Ghati Honey. {t.footer.rights}</span>
                    <span className="font-serif italic">{t.footer.craftedIn}</span>
                </div>
            </div>
        </footer>
    );
}
