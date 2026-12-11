import { useState } from "react";
import { PRODUCTS } from "../data/products";
import { useLocale } from "../i18n/LocaleContext";
import { ProductCard } from "../components/ProductCard";
import { Reveal } from "../components/Reveal";
import { PackageSearch } from "lucide-react";

export default function Products() {
    const { locale, t } = useLocale();
    const [filter, setFilter] = useState("all");

    const activeProducts = PRODUCTS.filter((p) => p.active);
    const varieties = activeProducts.map((p) => ({ slug: p.slug, name: p.name }));
    const visible = filter === "all" ? activeProducts : activeProducts.filter((p) => p.slug === filter);

    return (
        <div className="container-x py-14 md:py-20" data-testid="products-page">
            <Reveal className="max-w-2xl">
                <p className="overline-label">{t.productsPage.overline}</p>
                <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-forest sm:text-5xl">
                    {t.productsPage.title}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-clay">{t.productsPage.body}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-2" >
                <button
                    type="button"
                    onClick={() => setFilter("all")}
                    data-testid="filter-all"
                    aria-pressed={filter === "all"}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                        filter === "all"
                            ? "border-forest bg-forest text-cream"
                            : "border-line bg-white text-earth hover:border-gold hover:text-gold"
                    }`}
                >
                    {t.common.allVarieties}
                </button>
                {varieties.map((v) => (
                    <button
                        key={v.slug}
                        type="button"
                        onClick={() => setFilter(v.slug)}
                        data-testid={`filter-${v.slug}`}
                        aria-pressed={filter === v.slug}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                            filter === v.slug
                                ? "border-forest bg-forest text-cream"
                                : "border-line bg-white text-earth hover:border-gold hover:text-gold"
                        }`}
                    >
                        {v.name[locale]}
                    </button>
                ))}
            </Reveal>

            {visible.length === 0 ? (
                <div className="mt-16 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line bg-white p-16 text-center" data-testid="products-empty-state">
                    <PackageSearch className="h-10 w-10 text-gold" />
                    <h2 className="font-serif text-xl font-semibold text-forest">{t.productsPage.emptyTitle}</h2>
                    <p className="text-sm text-clay">{t.productsPage.emptyBody}</p>
                </div>
            ) : (
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-testid="products-grid">
                    {visible.map((p, i) => (
                        <Reveal key={p.id} delay={i * 0.06} className="h-full">
                            <ProductCard product={p} />
                        </Reveal>
                    ))}
                </div>
            )}
        </div>
    );
}
