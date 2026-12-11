import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { localePath, useLocale } from "../i18n/LocaleContext";
import { formatPricePaise } from "../lib/format";

export function ProductCard({ product, featured = false }) {
    const { locale, t } = useLocale();
    const validPrices = product.sizes
        .map((s) => s.pricePaise)
        .filter((p) => typeof p === "number" && Number.isFinite(p) && p > 0);
    const priceKnown = validPrices.length > 0;
    const minPriceFormatted = priceKnown ? formatPricePaise(Math.min(...validPrices), locale) : null;
    const priceLabel = priceKnown
        ? new Set(validPrices).size > 1
            ? `${t.common.priceFrom} ${minPriceFormatted}`
            : minPriceFormatted
        : t.common.priceOnEnquiry;

    return (
        <Link
            to={localePath(locale, `/products/${product.slug}`)}
            data-testid={`product-card-${product.slug}`}
            className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_20px_rgba(37,77,56,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_50px_rgba(37,77,56,0.14)] ${
                featured ? "lg:col-span-2 lg:flex-row" : ""
            }`}
        >
            <div className={`relative overflow-hidden ${featured ? "lg:w-1/2" : ""} aspect-[16/10]`}>
                <img
                    src={product.image}
                    alt={product.imageAlt[locale]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {product.isPlaceholder && (
                    <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-forest backdrop-blur">
                        {t.common.placeholderPhoto}
                    </span>
                )}
            </div>
            <div className={`flex flex-1 flex-col gap-3 p-6 sm:p-7 ${featured ? "lg:justify-center" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold tracking-tight text-forest">
                        {product.name[locale]}
                    </h3>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-earth transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                    </span>
                </div>
                <p className="text-sm leading-relaxed text-clay">{product.shortDescription[locale]}</p>
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
                    {product.sizes.map((s) => (
                        <span
                            key={s.grams}
                            className="rounded-full bg-cream-dark px-2.5 py-1 text-[0.7rem] font-semibold text-earth"
                        >
                            {s.label}
                        </span>
                    ))}
                    <span
                        data-testid={`product-card-price-${product.slug}`}
                        className={`ml-auto text-xs font-semibold ${priceKnown ? "text-forest" : "text-gold"}`}
                    >
                        {priceLabel}
                    </span>
                </div>
            </div>
        </Link>
    );
}
