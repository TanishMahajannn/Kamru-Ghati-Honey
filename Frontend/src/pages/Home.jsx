import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "../components/ui/accordion";
import { PRODUCTS, PLACEHOLDER_NOTE } from "../data/products";
import { localePath, useLocale } from "../i18n/LocaleContext";
import { Marquee } from "../components/Marquee";
import { MaskedLine, Reveal } from "../components/Reveal";
import { ProductCard } from "../components/ProductCard";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { genericMessage } from "../lib/whatsapp";

const HERO_IMG =
    "https://images.unsplash.com/photo-1671548185843-3f50c6c1060b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxyYXclMjBob25leSUyMGphciUyMHdvb2RlbiUyMGRpcHBlciUyMGdvbGRlbiUyMGxpcXVpZCUyMHN0dWRpb3xlbnwwfHx8fDE3OTMyMDQ4NzZ8MA&ixlib=rb-4.1.0&q=85";
const HIMALAYA_IMG =
    "https://images.unsplash.com/photo-1723871493526-79bfa8d9402e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwyfHxoaW1hbGF5YW4lMjBtb3VudGFpbnMlMjBuYXR1cmUlMjBmbG9yYWwlMjB3aWxkJTIwbGFuZHNjYXBlJTIwYmxvb218ZW58MHx8fHwxNzkzMjA0ODc2fDA&ixlib=rb-4.1.0&q=85";

function Hero() {
    const { locale, t } = useLocale();
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const jarY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);
    const bgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 60]);

    return (
        <section ref={ref} className="relative overflow-hidden bg-cream" data-testid="hero-section">
            <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-3xl" />
                <div className="absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-forest/10 blur-3xl" />
            </motion.div>

            <div className="container-x relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
                <div>
                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="overline-label"
                        data-testid="hero-overline"
                    >
                        {t.hero.overline}
                    </motion.p>

                    <h1 className="mt-5 font-serif text-[2.9rem] font-bold leading-[1.04] tracking-tight text-forest sm:text-6xl lg:text-7xl" data-testid="hero-title">
                        <MaskedLine delay={0.15}>{t.hero.line1}</MaskedLine>
                        <MaskedLine delay={0.3} className="italic text-gold">
                            {t.hero.line2}
                        </MaskedLine>
                    </h1>

                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.55 }}
                        className="mt-6 max-w-xl text-base leading-relaxed text-clay sm:text-lg"
                        data-testid="hero-subtitle"
                    >
                        {t.hero.sub}
                    </motion.p>

                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                        className="mt-9 flex flex-wrap items-center gap-4"
                    >
                        <Link
                            to={localePath(locale, "/products")}
                            data-testid="hero-explore-cta"
                            className="group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-forest-deep hover:shadow-[0_12px_30px_rgba(37,77,56,0.3)]"
                        >
                            {t.hero.ctaPrimary}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        <Link
                            to={localePath(locale, "/wholesale")}
                            data-testid="hero-wholesale-cta"
                            className="inline-flex items-center gap-2 rounded-full border-2 border-forest/20 px-7 py-3 text-sm font-semibold text-forest transition-all duration-300 hover:border-gold hover:text-gold"
                        >
                            {t.hero.ctaSecondary}
                        </Link>
                    </motion.div>
                </div>

                <motion.div
                    style={{ y: jarY }}
                    initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-auto w-full max-w-md lg:max-w-none"
                >
                    <div className="float-slow relative overflow-hidden rounded-[2.5rem] rounded-tr-[8rem] border border-line shadow-[0_30px_80px_rgba(87,58,43,0.25)]">
                        <img
                            src={HERO_IMG}
                            alt="Placeholder photograph of golden honey with a wooden dipper"
                            className="aspect-[4/5] w-full object-cover"
                            data-testid="hero-image"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest/25 via-transparent to-transparent" />
                    </div>
                    <div className="absolute -bottom-5 -left-5 rounded-2xl border border-line bg-white/90 px-5 py-3 shadow-lg backdrop-blur">
                        <p className="font-serif text-2xl font-bold text-forest">2020</p>
                        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-clay">
                            Choti Kashi, Mandi · H.P.
                        </p>
                    </div>
                </motion.div>
            </div>

            <div className="flex justify-center pb-6" aria-hidden="true">
                <ChevronDown className="h-5 w-5 animate-bounce text-gold" />
            </div>
        </section>
    );
}

export default function Home() {
    const { locale, t } = useLocale();

    return (
        <>
            <Hero />
            <Marquee items={t.marquee} />

            <section className="container-x py-20 md:py-28" data-testid="featured-products-section">
                <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <p className="overline-label">{t.featured.overline}</p>
                        <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl lg:text-5xl">
                            {t.featured.title}
                        </h2>
                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-clay sm:text-base">
                            {t.featured.body}
                        </p>
                    </div>
                    <Link
                        to={localePath(locale, "/products")}
                        data-testid="featured-view-all"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-gold-hover"
                    >
                        {t.featured.cta}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {PRODUCTS.filter((p) => p.active).map((p, i) => (
                        <Reveal key={p.id} delay={i * 0.08} className="h-full">
                            <ProductCard product={p} />
                        </Reveal>
                    ))}
                </div>
                <Reveal delay={0.2}>
                    <p className="mt-6 text-xs italic text-clay" data-testid="placeholder-photo-note">
                        {PLACEHOLDER_NOTE[locale]}
                    </p>
                </Reveal>
            </section>

            <section className="bg-cream-dark py-20 md:py-28" data-testid="story-preview-section">
                <div className="container-x grid items-center gap-12 lg:grid-cols-2">
                    <Reveal className="relative order-2 lg:order-1">
                        <div className="overflow-hidden rounded-[2.5rem] rounded-bl-[7rem] border border-line shadow-[0_25px_60px_rgba(87,58,43,0.18)]">
                            <img
                                src={HIMALAYA_IMG}
                                alt="Placeholder photograph of a Himalayan mountain valley near Mandi"
                                loading="lazy"
                                className="aspect-[5/4] w-full object-cover"
                                data-testid="story-image"
                            />
                        </div>
                        <div className="absolute -right-4 -top-4 rounded-2xl bg-gold px-5 py-3 text-white shadow-lg">
                            <p className="font-serif text-lg font-bold leading-none">Est. 2020</p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1} className="order-1 lg:order-2">
                        <p className="overline-label">{t.story.overline}</p>
                        <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl">
                            {t.story.title}
                        </h2>
                        <p className="mt-5 max-w-lg text-base leading-relaxed text-clay">{t.story.body}</p>
                        <Link
                            to={localePath(locale, "/about")}
                            data-testid="story-read-more"
                            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors duration-300 hover:bg-forest-deep"
                        >
                            {t.story.cta}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>
            </section>

            <section className="container-x py-20 md:py-28" data-testid="trust-section">
                <Reveal>
                    <h2 className="text-center font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl">
                        {t.trust.title}
                    </h2>
                </Reveal>
                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {t.trust.items.map((item, i) => (
                        <Reveal key={item.title} delay={i * 0.08}>
                            <div className="h-full rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_14px_40px_rgba(37,77,56,0.1)]">
                                <span className="font-serif text-3xl font-bold text-gold">{String(i + 1).padStart(2, "0")}</span>
                                <h3 className="mt-3 font-display text-lg font-semibold text-forest">{item.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-clay">{item.body}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="bg-forest py-20 text-cream md:py-28" data-testid="how-it-works-section">
                <div className="container-x">
                    <Reveal className="mb-14 text-center">
                        <p className="overline-label">{t.how.overline}</p>
                        <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">{t.how.title}</h2>
                    </Reveal>
                    <div className="grid gap-10 md:grid-cols-3">
                        {t.how.steps.map((step, i) => (
                            <Reveal key={step.title} delay={i * 0.12}>
                                <div className="relative">
                                    <span className="font-serif text-7xl font-bold text-gold/25">{i + 1}</span>
                                    <h3 className="mt-2 font-serif text-2xl font-semibold">{step.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-cream/75">{step.body}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={0.3} className="mt-14 flex justify-center">
                        <WhatsAppButton
                            message={genericMessage()}
                            label={t.contactStrip.cta}
                            testid="how-whatsapp-cta"
                            className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
                        />
                    </Reveal>
                </div>
            </section>

            <section className="container-x max-w-3xl py-20 md:py-28" data-testid="faq-section">
                <Reveal className="mb-10 text-center">
                    <p className="overline-label">{t.faq.overline}</p>
                    <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl">
                        {t.faq.title}
                    </h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <Accordion type="single" collapsible className="w-full" data-testid="faq-accordion">
                        {t.faq.items.map((item, i) => (
                            <AccordionItem key={i} value={`faq-${i}`} className="border-line">
                                <AccordionTrigger
                                    data-testid={`faq-trigger-${i}`}
                                    className="text-left font-display text-base font-semibold text-forest hover:text-gold hover:no-underline"
                                >
                                    {item.q}
                                </AccordionTrigger>
                                <AccordionContent className="text-sm leading-relaxed text-clay">
                                    {item.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </Reveal>
            </section>

            <section className="container-x pb-20 md:pb-28" data-testid="contact-strip-section">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-forest-deep px-8 py-14 text-center text-cream sm:px-16">
                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-3xl" aria-hidden="true" />
                        <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">{t.contactStrip.title}</h2>
                        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream/75 sm:text-base">
                            {t.contactStrip.body}
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center gap-4">
                            <Link
                                to={localePath(locale, "/contact")}
                                data-testid="contact-strip-cta"
                                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gold-hover"
                            >
                                {t.contactStrip.cta}
                            </Link>
                        </div>
                    </div>
                </Reveal>
            </section>
        </>
    );
}
