import { useParams, Link } from "react-router-dom";
import { Info } from "lucide-react";
import { localePath, useLocale } from "../i18n/LocaleContext";
import { Reveal } from "../components/Reveal";

export default function Policy() {
    const { policyKey } = useParams();
    const { locale, t } = useLocale();
    const page = t.policies.pages[policyKey];

    if (!page) {
        return (
            <div className="container-x py-24 text-center" data-testid="policy-not-found">
                <h1 className="font-serif text-3xl font-bold text-forest">{t.notFound.title}</h1>
                <Link to={localePath(locale)} className="mt-4 inline-block text-sm font-semibold text-gold" data-testid="policy-not-found-home">
                    {t.notFound.cta}
                </Link>
            </div>
        );
    }

    return (
        <div className="container-x max-w-3xl py-14 md:py-20" data-testid={`policy-page-${policyKey}`}>
            <Reveal>
                <p className="overline-label">{t.policies.overline}</p>
                <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-forest sm:text-5xl">
                    {page.title}
                </h1>
                <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-dashed border-gold/50 bg-gold-soft/40 px-5 py-4 text-xs italic leading-relaxed text-earth" data-testid="policy-placeholder-note">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                    {t.policies.updatedNote}
                </p>
            </Reveal>

            <div className="mt-10 space-y-8">
                {page.sections.map((s, i) => (
                    <Reveal key={i} delay={i * 0.05}>
                        <h2 className="font-serif text-xl font-semibold text-forest">{s.h}</h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-clay sm:text-base">{s.b}</p>
                    </Reveal>
                ))}
            </div>
        </div>
    );
}
