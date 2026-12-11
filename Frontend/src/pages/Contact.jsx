import { Instagram, Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { BUSINESS, isWhatsAppConfigured, WHATSAPP_NUMBER } from "../config";
import { buildWaUrl, genericMessage } from "../lib/whatsapp";
import { Reveal } from "../components/Reveal";

// Optional contact channels render only when configured — never show broken
// links, empty cards or invented details.
function formatWhatsAppDisplay(digits) {
    if (/^91\d{10}$/.test(digits)) {
        return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
    }
    return `+${digits}`;
}

export default function Contact() {
    const { t } = useLocale();
    const waUrl = isWhatsAppConfigured ? buildWaUrl(WHATSAPP_NUMBER, genericMessage()) : null;

    const cards = [
        waUrl && {
            icon: MessageCircle,
            label: t.contact.whatsapp,
            value: formatWhatsAppDisplay(WHATSAPP_NUMBER),
            href: waUrl,
            testid: "contact-whatsapp",
            external: true,
        },
        BUSINESS.phone && {
            icon: Phone,
            label: t.contact.phone,
            value: BUSINESS.phone,
            href: `tel:${BUSINESS.phone}`,
            testid: "contact-phone",
        },
        BUSINESS.email && {
            icon: Mail,
            label: t.contact.email,
            value: BUSINESS.email,
            href: `mailto:${BUSINESS.email}`,
            testid: "contact-email",
        },
        {
            icon: MapPin,
            label: t.contact.address,
            value: t.contact.addressValue,
            testid: "contact-address",
        },
    ].filter(Boolean);

    const socials = [
        BUSINESS.instagram && { icon: Instagram, href: BUSINESS.instagram, label: "Instagram", testid: "contact-instagram" },
        BUSINESS.facebook && { icon: Facebook, href: BUSINESS.facebook, label: "Facebook", testid: "contact-facebook" },
    ].filter(Boolean);

    return (
        <div className="container-x max-w-3xl py-14 md:py-20" data-testid="contact-page">
            <Reveal>
                <p className="overline-label">{t.contact.overline}</p>
                <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-forest sm:text-5xl">
                    {t.contact.title}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-clay">{t.contact.body}</p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {cards.map((card, i) => (
                    <Reveal key={card.testid} delay={i * 0.06}>
                        <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-6">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-light text-forest">
                                <card.icon className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{card.label}</p>
                                {card.href ? (
                                    <a
                                        href={card.href}
                                        target={card.external ? "_blank" : undefined}
                                        rel={card.external ? "noopener noreferrer" : undefined}
                                        data-testid={card.testid}
                                        className="mt-1 block font-display text-base font-semibold text-forest transition-colors hover:text-gold"
                                    >
                                        {card.value}
                                    </a>
                                ) : (
                                    <p className="mt-1 font-display text-base font-semibold text-forest" data-testid={card.testid}>
                                        {card.value}
                                    </p>
                                )}
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>

            {socials.length > 0 && (
                <Reveal delay={0.2} className="mt-10">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-earth">{t.contact.social}</p>
                    <div className="mt-3 flex gap-3">
                        {socials.map((s) => (
                            <a
                                key={s.testid}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={s.label}
                                data-testid={s.testid}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-forest transition-colors hover:border-gold hover:text-gold"
                            >
                                <s.icon className="h-5 w-5" />
                            </a>
                        ))}
                    </div>
                </Reveal>
            )}
        </div>
    );
}
