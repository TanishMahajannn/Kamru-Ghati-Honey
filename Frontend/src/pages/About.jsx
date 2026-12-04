import { useLocale } from "../i18n/LocaleContext";
import { Reveal } from "../components/Reveal";

const BEEKEEPING_IMG =
    "https://images.unsplash.com/photo-1775239555862-8780dc4aad33?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHxoaW1hbGF5YW4lMjBtb3VudGFpbnMlMjBuYXR1cmUlMjBmbG9yYWwlMjB3aWxkJTIwbGFuZHNjYXBlJTIwYmxvb218ZW58MHx8fHwxNzkzMjA0ODc2fDA&ixlib=rb-4.1.0&q=85";

export default function About() {
    const { locale, t } = useLocale();

    return (
        <div className="container-x py-14 md:py-20" data-testid="about-page">
            <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
                <Reveal>
                    <p className="overline-label">{t.about.overline}</p>
                    <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-forest sm:text-5xl">
                        {t.about.title}
                    </h1>
                    <div className="mt-6 max-w-xl space-y-5 text-base leading-relaxed text-clay">
                        <p>{t.about.para1}</p>
                        <p>{t.about.para2}</p>
                        <p>{t.about.para3}</p>
                    </div>
                    <p className="mt-8 max-w-xl rounded-xl border border-dashed border-gold/50 bg-gold-soft/40 px-5 py-4 text-xs italic leading-relaxed text-earth" data-testid="about-owner-note">
                        {t.about.placeholderNote}
                    </p>
                </Reveal>

                <Reveal delay={0.12}>
                    <div className="overflow-hidden rounded-[2.5rem] rounded-tl-[7rem] border border-line shadow-[0_25px_60px_rgba(87,58,43,0.18)]">
                        <img
                            src={BEEKEEPING_IMG}
                            alt="Placeholder photograph of Himalayan highlands"
                            loading="lazy"
                            className="aspect-[4/4.4] w-full object-cover"
                            data-testid="about-image"
                        />
                    </div>
                </Reveal>
            </div>

            <Reveal delay={0.1} className="mt-20">
                <h2 className="font-serif text-2xl font-bold tracking-tight text-forest sm:text-3xl">
                    {t.about.factsTitle}
                </h2>
                <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5" data-testid="about-facts">
                    {t.about.facts.map((f) => (
                        <div key={f.k} className="bg-white p-6">
                            <dt className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-gold">{f.k}</dt>
                            <dd className="mt-2 font-display text-sm font-semibold leading-snug text-forest">{f.v}</dd>
                        </div>
                    ))}
                </dl>
            </Reveal>
        </div>
    );
}
