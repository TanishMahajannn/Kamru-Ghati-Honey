import { useMemo, useState } from "react";
import { z } from "zod";
import { Check, MessageCircle, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS } from "../data/products";
import { messages } from "../i18n/messages";
import { useLocale } from "../i18n/LocaleContext";
import { isWhatsAppConfigured, WHATSAPP_NUMBER } from "../config";
import { buildWaUrl, wholesaleMessage } from "../lib/whatsapp";
import { Reveal } from "../components/Reveal";

function getWholesaleSchema(errors) {
    return z.object({
        name: z.string().trim().min(1, errors.name),
        businessTypeIdx: z
            .number({ required_error: errors.businessType, invalid_type_error: errors.businessType })
            .int()
            .min(0, errors.businessType),
        products: z.array(z.string()).min(1, errors.products),
        sizes: z.array(z.string()).min(1, errors.sizes),
        quantity: z.string().trim().min(1, errors.quantity),
        location: z.string().trim().min(1, errors.location),
        message: z.string().max(500).optional(),
    });
}

export default function Wholesale() {
    const { locale, t } = useLocale();
    const w = t.wholesale;

    const wholesaleProducts = useMemo(
        () => PRODUCTS.filter((p) => p.active && p.wholesaleOpen),
        []
    );

    const availableSizes = useMemo(() => {
        const seen = new Set();
        const labels = [];
        for (const p of wholesaleProducts) {
            for (const s of p.sizes) {
                if (!seen.has(s.label)) {
                    seen.add(s.label);
                    labels.push(s.label);
                }
            }
        }
        return labels;
    }, [wholesaleProducts]);

    const [name, setName] = useState("");
    const [businessTypeIdx, setBusinessTypeIdx] = useState(null);
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [quantity, setQuantity] = useState("");
    const [location, setLocation] = useState("");
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});
    const [lastWaUrl, setLastWaUrl] = useState(null);

    const clearError = (field) => {
        setErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const toggleItem = (setter, value, field) => {
        setter((prev) =>
            prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
        );
        clearError(field);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isWhatsAppConfigured) return;

        const schema = getWholesaleSchema(w.errors);
        const parsed = schema.safeParse({
            name,
            businessTypeIdx,
            products: selectedProducts,
            sizes: selectedSizes,
            quantity,
            location,
            message,
        });

        if (!parsed.success) {
            const fieldErrors = {};
            for (const issue of parsed.error.issues) {
                const key = issue.path[0];
                if (key && !fieldErrors[key]) {
                    fieldErrors[key] = issue.message;
                }
            }
            setErrors(fieldErrors);
            return;
        }

        const productNames = selectedProducts
            .map((slug) => wholesaleProducts.find((p) => p.slug === slug)?.name.en || slug);
        const buyerTypeEn = messages.en.wholesale.types[businessTypeIdx] || w.types[businessTypeIdx];

        const msg = wholesaleMessage({
            name: parsed.data.name,
            businessType: buyerTypeEn,
            products: productNames,
            sizes: parsed.data.sizes,
            quantity: parsed.data.quantity,
            location: parsed.data.location,
            message: parsed.data.message || "",
        });

        const url = buildWaUrl(WHATSAPP_NUMBER, msg);
        if (!url) return;

        setErrors({});
        setLastWaUrl(url);
        toast.success(w.sending);
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="container-x max-w-3xl py-14 md:py-20" data-testid="wholesale-page">
            <Reveal>
                <p className="overline-label">{w.overline}</p>
                <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-forest sm:text-5xl">
                    {w.title}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-clay">{w.intro}</p>
            </Reveal>

            <Reveal delay={0.1}>
                <form
                    onSubmit={handleSubmit}
                    noValidate
                    data-testid="wholesale-inquiry-form"
                    className="mt-10 space-y-7 rounded-[2rem] border border-line bg-white p-6 shadow-[0_8px_30px_rgba(37,77,56,0.06)] sm:p-10"
                >
                    <div>
                        <label
                            htmlFor="wholesale-name"
                            className="block text-xs font-bold uppercase tracking-[0.2em] text-earth"
                        >
                            {w.name} <span className="text-gold">*</span>
                        </label>
                        <input
                            id="wholesale-name"
                            type="text"
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                clearError("name");
                            }}
                            data-testid="wholesale-name-input"
                            aria-invalid={Boolean(errors.name)}
                            className="mt-2.5 w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink placeholder:text-clay/60 focus:border-gold focus:bg-white focus:outline-none"
                        />
                        {errors.name && (
                            <p role="alert" className="mt-1.5 text-xs font-medium text-destructive" data-testid="wholesale-error-name">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-earth">
                            {w.businessType} <span className="text-gold">*</span>
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={w.businessType}>
                            {w.types.map((label, idx) => {
                                const active = businessTypeIdx === idx;
                                return (
                                    <button
                                        key={label}
                                        type="button"
                                        role="radio"
                                        aria-checked={active}
                                        onClick={() => {
                                            setBusinessTypeIdx(idx);
                                            clearError("businessTypeIdx");
                                        }}
                                        data-testid={`wholesale-type-${idx}`}
                                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                                            active
                                                ? "border-forest bg-forest text-cream"
                                                : "border-line bg-cream/50 text-earth hover:border-gold hover:text-gold"
                                        }`}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>
                        {errors.businessTypeIdx && (
                            <p role="alert" className="mt-1.5 text-xs font-medium text-destructive" data-testid="wholesale-error-type">
                                {errors.businessTypeIdx}
                            </p>
                        )}
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-earth">
                            {w.productsLabel} <span className="text-gold">*</span>
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {wholesaleProducts.map((p) => {
                                const selected = selectedProducts.includes(p.slug);
                                return (
                                    <button
                                        key={p.slug}
                                        type="button"
                                        aria-pressed={selected}
                                        onClick={() => toggleItem(setSelectedProducts, p.slug, "products")}
                                        data-testid={`wholesale-product-${p.slug}`}
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                                            selected
                                                ? "border-gold bg-gold text-white"
                                                : "border-line bg-cream/50 text-earth hover:border-gold hover:text-gold"
                                        }`}
                                    >
                                        {selected && <Check className="h-3.5 w-3.5" />}
                                        {p.name[locale]}
                                    </button>
                                );
                            })}
                        </div>
                        {errors.products && (
                            <p role="alert" className="mt-1.5 text-xs font-medium text-destructive" data-testid="wholesale-error-products">
                                {errors.products}
                            </p>
                        )}
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-earth">
                            {w.sizesLabel} <span className="text-gold">*</span>
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {availableSizes.map((label) => {
                                const selected = selectedSizes.includes(label);
                                return (
                                    <button
                                        key={label}
                                        type="button"
                                        aria-pressed={selected}
                                        onClick={() => toggleItem(setSelectedSizes, label, "sizes")}
                                        data-testid={`wholesale-size-${label.replace(/\s/g, "")}`}
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                                            selected
                                                ? "border-gold bg-gold text-white"
                                                : "border-line bg-cream/50 text-earth hover:border-gold hover:text-gold"
                                        }`}
                                    >
                                        {selected && <Check className="h-3.5 w-3.5" />}
                                        {label}
                                    </button>
                                );
                            })}
                        </div>
                        {errors.sizes && (
                            <p role="alert" className="mt-1.5 text-xs font-medium text-destructive" data-testid="wholesale-error-sizes">
                                {errors.sizes}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="wholesale-quantity"
                                className="block text-xs font-bold uppercase tracking-[0.2em] text-earth"
                            >
                                {w.quantityLabel} <span className="text-gold">*</span>
                            </label>
                            <input
                                id="wholesale-quantity"
                                type="text"
                                value={quantity}
                                onChange={(e) => {
                                    setQuantity(e.target.value);
                                    clearError("quantity");
                                }}
                                placeholder={w.quantityPlaceholder}
                                data-testid="wholesale-quantity-input"
                                aria-invalid={Boolean(errors.quantity)}
                                className="mt-2.5 w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink placeholder:text-clay/60 focus:border-gold focus:bg-white focus:outline-none"
                            />
                            {errors.quantity && (
                                <p role="alert" className="mt-1.5 text-xs font-medium text-destructive" data-testid="wholesale-error-quantity">
                                    {errors.quantity}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="wholesale-location"
                                className="block text-xs font-bold uppercase tracking-[0.2em] text-earth"
                            >
                                {w.locationLabel} <span className="text-gold">*</span>
                            </label>
                            <input
                                id="wholesale-location"
                                type="text"
                                value={location}
                                onChange={(e) => {
                                    setLocation(e.target.value);
                                    clearError("location");
                                }}
                                data-testid="wholesale-location-input"
                                aria-invalid={Boolean(errors.location)}
                                className="mt-2.5 w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink placeholder:text-clay/60 focus:border-gold focus:bg-white focus:outline-none"
                            />
                            {errors.location && (
                                <p role="alert" className="mt-1.5 text-xs font-medium text-destructive" data-testid="wholesale-error-location">
                                    {errors.location}
                                </p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="wholesale-message"
                            className="block text-xs font-bold uppercase tracking-[0.2em] text-earth"
                        >
                            {w.messageLabel}{" "}
                            <span className="font-normal lowercase text-clay">({w.optional})</span>
                        </label>
                        <textarea
                            id="wholesale-message"
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value.slice(0, 500))}
                            data-testid="wholesale-message-input"
                            className="mt-2.5 w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink placeholder:text-clay/60 focus:border-gold focus:bg-white focus:outline-none"
                        />
                    </div>

                    <div className="pt-2">
                        {isWhatsAppConfigured ? (
                            <button
                                type="submit"
                                data-testid="wholesale-inquiry-form-submit"
                                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gold-hover"
                            >
                                <MessageCircle className="h-4 w-4" />
                                {w.submit}
                            </button>
                        ) : (
                            <div className="space-y-2">
                                <button
                                    type="button"
                                    disabled
                                    data-testid="wholesale-inquiry-form-submit-disabled"
                                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-line px-8 py-4 text-sm font-semibold text-clay"
                                >
                                    <MessageCircle className="h-4 w-4" />
                                    {w.submit}
                                </button>
                                <p data-testid="whatsapp-setup-pending-note" className="text-xs text-clay">
                                    <span className="font-semibold text-earth">{t.common.setupPendingTitle}.</span>{" "}
                                    {t.common.setupPendingBody}
                                </p>
                            </div>
                        )}

                        {lastWaUrl && (
                            <p className="mt-4 text-sm" data-testid="wholesale-whatsapp-fallback">
                                <a
                                    href={lastWaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 font-semibold text-forest underline underline-offset-4 hover:text-gold"
                                >
                                    {w.sending}
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            </p>
                        )}

                        <p className="mt-4 text-xs leading-relaxed text-clay">{w.note}</p>
                    </div>
                </form>
            </Reveal>
        </div>
    );
}
