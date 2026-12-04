// Product catalogue — single source of truth for version 1.
// The owner/developer edits this file and redeploys to update the catalogue
// (Option A in the project spec). Prices are integer paise; null means
// "not confirmed — price on enquiry". available: null means the business has
// not confirmed stock yet, so the UI asks the customer to confirm on WhatsApp
// instead of claiming the product is in stock.
// Images are curated placeholders until real product photographs are supplied.

/**
 * @typedef {Object} ProductSize
 * @property {number} grams
 * @property {string} label
 * @property {number|null} pricePaise
 * @property {boolean|null} available
 *
 * @typedef {Object} HoneyProduct
 * @property {string} id
 * @property {string} slug
 * @property {{en: string, hi: string}} name
 * @property {{en: string, hi: string}} shortDescription
 * @property {{en: string, hi: string}} description
 * @property {string} image
 * @property {{en: string, hi: string}} imageAlt
 * @property {ProductSize[]} sizes
 * @property {boolean} active
 * @property {boolean} wholesaleOpen
 */

const STANDARD_SIZES = [
    { grams: 250, label: "250 g", pricePaise: null, available: null },
    { grams: 500, label: "500 g", pricePaise: null, available: null },
    { grams: 1000, label: "1 kg", pricePaise: null, available: null },
];

/** @type {HoneyProduct[]} */
export const PRODUCTS = [
    {
        id: "multi-flora",
        slug: "multi-flora",
        name: { en: "Multi Flora", hi: "मल्टी फ्लोरा" },
        shortDescription: {
            en: "Our signature wildflower honey — a layered, everyday table honey from the Kamru Ghati collection.",
            hi: "हमारा प्रमुख बहु-पुष्प शहद — कामरू घाटी संग्रह की रोज़मर्रा की पसंद।",
        },
        description: {
            en: "Multi Flora is the flagship variety of the Kamru Ghati Honey collection, drawn from mixed floral bloom. Full tasting notes and sourcing details will be published here once confirmed by the family. Available for both retail jars and wholesale supply — please enquire for current pricing and availability.",
            hi: "मल्टी फ्लोरा कामरू घाटी हनी संग्रह की प्रमुख किस्म है, जो मिश्रित पुष्पों से बनती है। विस्तृत स्वाद-विवरण और स्रोत की जानकारी परिवार की पुष्टि के बाद यहाँ जोड़ी जाएगी। खुदरा और थोक दोनों के लिए उपलब्ध — वर्तमान मूल्य और उपलब्धता के लिए पूछताछ करें।",
        },
        image: "https://images.unsplash.com/photo-1555175322-be2f60a0eedd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBob25leSUyMGphciUyMGFlc3RoZXRpYyUyMGdvbGRlbiUyMGhvbmV5JTIwc3R1ZGlvJTIwcGhvdG9ncmFwaHl8ZW58MHx8fHllbGxvd3wxNzkzMjA0ODY5fDA&ixlib=rb-4.1.0&q=85",
        imageAlt: {
            en: "Placeholder photograph of a golden jar of Multi Flora honey",
            hi: "मल्टी फ्लोरा शहद के सुनहरे जार की प्लेसहोल्डर तस्वीर",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
    {
        id: "lahul-spiti",
        slug: "lahul-spiti",
        name: { en: "Lahul Spiti", hi: "लाहौल स्पीति" },
        shortDescription: {
            en: "A distinctive high-altitude variety from the collection, named for the Lahaul–Spiti region.",
            hi: "लाहौल-स्पीति क्षेत्र के नाम पर संग्रह की एक विशेष उच्च-हिमालयी किस्म।",
        },
        description: {
            en: "Lahul Spiti is a distinctive variety in the Kamru Ghati Honey collection. Precise sourcing records are being documented by the family and will be published here before any origin claims are made. Enquire on WhatsApp for current sizes, pricing and availability.",
            hi: "लाहौल स्पीति कामरू घाटी हनी संग्रह की एक विशिष्ट किस्म है। स्रोत के सटीक अभिलेख परिवार द्वारा तैयार किए जा रहे हैं और किसी भी दावे से पहले यहाँ प्रकाशित होंगे। मूल्य और उपलब्धता के लिए व्हाट्सऐप पर पूछताछ करें।",
        },
        image: "https://images.unsplash.com/photo-1562597249-aef6464689a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w8NjAzMjV8MHwxfHNlYXJjaHwxfHxoaW1hbGF5YW4lMjBtb3VudGFpbnMlMjBuYXR1cmUlMjBmbG9yYWwlMjB3aWxkJTIwbGFuZHNjYXBlJTIwYmxvb218ZW58MHx8fHwxNzkzMjA0ODc2fDA&ixlib=rb-4.1.0&q=85",
        imageAlt: {
            en: "Placeholder photograph of a Himalayan valley landscape for Lahul Spiti honey",
            hi: "लाहौल स्पीति शहद हेतु हिमालयी घाटी की प्लेसहोल्डर तस्वीर",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
    {
        id: "ajwain",
        slug: "ajwain",
        name: { en: "Ajwain", hi: "अजवाइन" },
        shortDescription: {
            en: "A bold, herbaceous single-crop honey from ajwain (carom) bloom.",
            hi: "अजवाइन के पुष्प से बना तीखा, भरपूर एकल-फसल शहद।",
        },
        description: {
            en: "Ajwain honey comes from the bloom of the ajwain (carom) crop and is known for its pronounced herbal character. Detailed sourcing and tasting notes will be added once confirmed by the family. Enquire for sizes, pricing and availability.",
            hi: "अजवाइन शहद अजवाइन फसल के पुष्पों से बनता है और इसकी पहचान इसकी तीखी हर्बल खुशबू है। विस्तृत जानकारी परिवार की पुष्टि के बाद जोड़ी जाएगी। आकार, मूल्य और उपलब्धता के लिए पूछताछ करें।",
        },
        image: "https://images.unsplash.com/photo-1528697070265-780e0cda625f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob25leSUyMGphciUyMGFlc3RoZXRpYyUyMGdvbGRlbiUyMGhvbmV5JTIwc3R1ZGlvJTIwcGhvdG9ncmFwaHl8ZW58MHx8fHllbGxvd3wxNzkzMjA0ODY5fDA&ixlib=rb-4.1.0&q=85",
        imageAlt: {
            en: "Placeholder photograph of a jar of Ajwain honey",
            hi: "अजवाइन शहद के जार की प्लेसहोल्डर तस्वीर",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
    {
        id: "jamun",
        slug: "jamun",
        name: { en: "Jamun", hi: "जामुन" },
        shortDescription: {
            en: "A deep-toned honey from jamun (Indian blackberry) bloom, rich and dark.",
            hi: "जामुन के पुष्पों से बना गहरे रंग का समृद्ध शहद।",
        },
        description: {
            en: "Jamun honey is gathered from the bloom of the jamun (Indian blackberry) tree and pours a deeper, darker tone. Full sourcing notes will be published after owner confirmation. Enquire for sizes, pricing and availability.",
            hi: "जामुन शहद जामुन के पेड़ के पुष्पों से प्राप्त होता है और इसका रंग गहरा होता है। स्रोत की पूरी जानकारी पुष्टि के बाद प्रकाशित होगी। आकार, मूल्य और उपलब्धता के लिए पूछताछ करें।",
        },
        image: "https://images.unsplash.com/photo-1773957949199-bc3aa74850ea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxyYXclMjBob25leSUyMGphciUyMHdvb2RlbiUyMGRpcHBlciUyMGdvbGRlbiUyMGxpcXVpZCUyMHN0dWRpb3xlbnwwfHx8fDE3OTMyMDQ4NzZ8MA&ixlib=rb-4.1.0&q=85",
        imageAlt: {
            en: "Placeholder photograph of dark Jamun honey with a wooden dipper",
            hi: "लकड़ी के डिपर के साथ गहरे जामुन शहद की प्लेसहोल्डर तस्वीर",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
];

export function getProductBySlug(slug) {
    return PRODUCTS.find((p) => p.slug === slug && p.active) || null;
}

export const PLACEHOLDER_NOTE = {
    en: "Photographs are curated placeholders until the family's own product photography is ready.",
    hi: "परिवार की अपनी उत्पाद तस्वीरें तैयार होने तक तस्वीरें प्लेसहोल्डर हैं।",
};
