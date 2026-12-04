import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { localePath, useLocale } from "../i18n/LocaleContext";

export default function NotFound() {
    const { locale, t } = useLocale();
    return (
        <div className="container-x flex flex-col items-center gap-4 py-28 text-center" data-testid="not-found-page">
            <Compass className="h-12 w-12 text-gold" />
            <h1 className="font-serif text-4xl font-bold tracking-tight text-forest">{t.notFound.title}</h1>
            <p className="text-clay">{t.notFound.body}</p>
            <Link
                to={localePath(locale)}
                data-testid="not-found-home-link"
                className="mt-3 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
            >
                {t.notFound.cta}
            </Link>
        </div>
    );
}
