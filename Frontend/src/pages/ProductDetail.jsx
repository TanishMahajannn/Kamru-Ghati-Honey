import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import { getProductBySlug, PRODUCTS } from "../data/products";
import { localePath, useLocale } from "../i18n/LocaleContext";
import { clampQuantity, formatPricePaise, MIN_QTY, MAX_QTY } from "../lib/format";
import { retailMessage } from "../lib/whatsapp";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { ProductCard } from "../components/ProductCard";
import { Reveal } from "../components/Reveal";

export default function ProductDetail() {
    const { slug } = useParams();
    const { locale, t } = useLocale();
    const product = getProductBySlug(slug);

    const [sizeIdx, setSizeIdx] = useState(() => (product && product.sizes.length > 1 ? 1 : 0));
    const [qty, setQty] = useState(1);
    const [question, setQuestion] = useState("");

    useEffect(() => {
        setSizeIdx(product && product.sizes.length > 1 ? 1 : 0);
        setQty(1);
        setQuestion("");
    }, [slug, product]);

    const safeIdx = product ? Math.min(sizeIdx, Math.max(0, product.sizes.length - 1)) : 0;
    const size = product ? product.sizes[safeIdx] : null;

    const message = useMemo(() => {
        if (!product || !size) return "";
        return retailMessage({
            productName: product.name.en,
            sizeLabel: size.label,
            quantity: qty,
            pageUrl: typeof window !== "undefined" ? window.location.href : "",
            question,
        });
    }, [product, size, qty, question]);

    if (!product) {
        return (
            <div className="container-x flex flex-col items-center gap-4 py-24 text-center" data-testid="product-not-found">
                <h1 className="font-serif text-3xl font-bold text-forest">{t.detail.notFoundTitle}</h1>
                <p className="text-clay">{t.detail.notFoundBody}</p>
                <Link
                    to={localePath(locale, "/products")}
                    className="mt-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream"
                    data-testid="product-not-found-back"
                >
                    {t.detail.backToProducts}
                </Link>
            </div>
        );
    }

    const price = formatPricePaise(size.pricePaise, locale);
    const availabilityLabel =
        size.available === true
            ? t.detail.inStock
            : size.available === false
              ? t.detail.outOfStock
              : t.detail.availabilityUnknown;
    const related = PRODUCTS.filter((p) => p.active && p.slug !== product.slug).slice(0, 3);

    return (
        <div className="container-x py-12 md:py-16" data-testid="product-detail-page">
            <Link
                to={localePath(locale, "/products")}
                data-testid="back-to-products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-clay transition-colors hover:text-gold"
            >
                <ArrowLeft className="h-4 w-4" />
                {t.detail.backToProducts}
            </Link>

            <div className="mt-8 grid gap-12 lg:grid-cols-2">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[2.5rem] rounded-tr-[7rem] border border-line shadow-[0_25px_70px_rgba(87,58,43,0.18)]">
                        <img
                            src={product.image}
                            alt={product.imageAlt[locale]}
                            className="aspect-[16/10] w-full object-cover"
                            data-testid="product-image"
                        />
                        {product.isPlaceholder && (
                            <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-forest backdrop-blur">
                                {t.common.placeholderPhoto}
                            </span>
                        )}
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <p className="overline-label">Kamru Ghati Honey</p>
                    <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-forest sm:text-5xl" data-testid="product-name">
                        {product.name[locale]}
                    </h1>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-clay" data-testid="product-description">
                        {product.description[locale]}
                    </p>

                    <div className="mt-8">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-earth">{t.detail.selectSize}</p>
                        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={t.detail.selectSize}>
                            {product.sizes.map((s, i) => (
                                <button
                                    key={s.grams}
                                    type="button"
                                    role="radio"
                                    aria-checked={i === safeIdx}
                                    onClick={() => setSizeIdx(i)}
                                    data-testid={`size-selector-${s.label.replace(/\s/g, "")}`}
                                    className={`rounded-full border-2 px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                                        i === safeIdx
                                            ? "border-gold bg-gold text-white shadow-[0_8px_20px_rgba(217,142,4,0.35)]"
                                            : "border-line bg-white text-earth hover:border-gold/60"
                                    }`}
                                >
                                    {s.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-6">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-earth">{t.detail.qtyLabel}</p>
                            <div className="mt-2 inline-flex items-center rounded-full border border-line bg-white">
                                <button
                                    type="button"
                                    onClick={() => setQty((q) => clampQuantity(q - 1))}
                                    disabled={qty <= MIN_QTY}
                                    data-testid="qty-decrease"
                                    aria-label="Decrease quantity"
                                    className="flex h-10 w-10 items-center justify-center rounded-l-full text-earth transition-colors hover:text-gold disabled:opacity-30"
                                >
                                    <Minus className="h-4 w-4" />
                                </button>
                                <span className="w-12 text-center font-display text-lg font-bold text-forest" data-testid="qty-value" aria-live="polite">
                                    {qty}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setQty((q) => clampQuantity(q + 1))}
                                    disabled={qty >= MAX_QTY}
                                    data-testid="qty-increase"
                                    aria-label="Increase quantity"
                                    className="flex h-10 w-10 items-center justify-center rounded-r-full text-earth transition-colors hover:text-gold disabled:opacity-30"
                                >
                                    <Plus className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-earth">{t.detail.priceLabel}</p>
                            <p className="mt-2 font-serif text-2xl font-bold text-forest" data-testid="product-price" aria-live="polite">
                                {price || t.detail.priceOnEnquiry}
                            </p>
                        </div>
                    </div>

                    <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest-light px-4 py-1.5 text-xs font-semibold text-forest" data-testid="availability-status">
                        {availabilityLabel}
                    </p>

                    <div className="mt-7">
                        <label htmlFor="enquiry-question" className="sr-only">{t.detail.questionPlaceholder}</label>
                        <textarea
                            id="enquiry-question"
                            rows={2}
                            value={question}
                            onChange={(e) => setQuestion(e.target.value.slice(0, 300))}
                            placeholder={t.detail.questionPlaceholder}
                            data-testid="enquiry-question-input"
                            className="w-full max-w-xl rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-clay/60 focus:border-gold focus:outline-none"
                        />
                    </div>

                    <div className="mt-5">
                        <WhatsAppButton
                            message={message}
                            label={t.detail.enquire}
                            testid="product-whatsapp-enquiry"
                            className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
                        />
                        <p className="mt-3 max-w-md text-xs leading-relaxed text-clay">{t.detail.enquireNote}</p>
                        <p className="mt-4 text-sm">
                            <Link to={localePath(locale, "/wholesale")} className="font-semibold text-gold underline-offset-4 hover:underline" data-testid="detail-wholesale-link">
                                {t.detail.wholesaleHint}
                            </Link>
                        </p>
                    </div>
                </Reveal>
            </div>

            <section className="mt-24" data-testid="related-products-section">
                <h2 className="font-serif text-2xl font-bold tracking-tight text-forest sm:text-3xl">
                    {t.common.relatedProducts}
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {related.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>
        </div>
    );
}
