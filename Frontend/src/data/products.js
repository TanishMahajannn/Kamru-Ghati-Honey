import multiFloraImg from "../assets/products/multi-flora.jpg";
import lahaulSpitiImg from "../assets/products/lahaul-spiti.jpg";
import jamunFloraImg from "../assets/products/jamun-flora.jpg";
import chichriFloraImg from "../assets/products/chichri-flora.jpg";
import tulsiFloraImg from "../assets/products/tulsi-flora.jpg";
import creamHoneyImg from "../assets/products/cream-honey.jpg";

// Product catalogue — single source of truth for version 1.
// The owner/developer edits this file and redeploys to update the catalogue
// (Option A in the project spec). Prices are integer paise; null means
// "not confirmed — price on enquiry". available: null means the business has
// not confirmed stock yet, so the UI asks the customer to confirm on WhatsApp
// instead of claiming the product is in stock.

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
            en: "Our signature wildflower honey (Kadi Patta, Shisham, Kuzza, Bushuti) — a layered, everyday table honey.",
            hi: "कड़ी पत्ता, शीशम, कुज़्ज़ा और बुशूती के पुष्पों से बना हमारा प्रमुख बहु-पुष्प शहद।",
        },
        description: {
            en: "Multi Flora Honey is the flagship variety of the Kamru Ghati Honey collection, drawn from mixed Himalayan blooms including Kadi Patta, Shisham, Kuzza and Bushuti. Available for both retail jars and wholesale supply — please enquire on WhatsApp for current pricing and availability.",
            hi: "मल्टी फ्लोरा कामरू घाटी हनी संग्रह की प्रमुख किस्म है, जो कड़ी पत्ता, शीशम, कुज़्ज़ा और बुशूती सहित मिश्रित हिमालयी पुष्पों से बनती है। खुदरा और थोक दोनों के लिए उपलब्ध — वर्तमान मूल्य और उपलब्धता के लिए व्हाट्सऐप पर पूछताछ करें।",
        },
        image: multiFloraImg,
        imageAlt: {
            en: "Kamru Ghati Multi Flora Honey jars in 250 g and 500 g sizes",
            hi: "250 ग्राम और 500 ग्राम जार में कामरू घाटी मल्टी फ्लोरा शहद",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
    {
        id: "lahul-spiti",
        slug: "lahul-spiti",
        name: { en: "Herbs of Lahaul & Spiti", hi: "लाहौल और स्पीति की जड़ी-बूटियाँ" },
        shortDescription: {
            en: "A distinctive high-altitude herbal variety from the Lahaul & Spiti ranges.",
            hi: "लाहौल-स्पीति की ऊँची पहाड़ियों के नाम पर संग्रह की एक विशेष हर्बल किस्म।",
        },
        description: {
            en: "Herbs of Lahaul & Spiti Honey is a distinctive high-altitude variety in the Kamru Ghati Honey collection, procured from the ranges of Himachal Pradesh. Enquire on WhatsApp for current sizes, pricing and availability.",
            hi: "हर्ब्स ऑफ़ लाहौल एंड स्पीति कामरू घाटी हनी संग्रह की एक विशिष्ट उच्च-हिमालयी किस्म है, जो हिमाचल प्रदेश की पहाड़ियों से प्राप्त की जाती है। आकार, मूल्य और उपलब्धता के लिए व्हाट्सऐप पर पूछताछ करें।",
        },
        image: lahaulSpitiImg,
        imageAlt: {
            en: "Kamru Ghati Herbs of Lahaul & Spiti Honey jars in 250 g and 500 g sizes",
            hi: "250 ग्राम और 500 ग्राम जार में कामरू घाटी लाहौल और स्पीति हर्ब्स शहद",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
    {
        id: "jamun",
        slug: "jamun",
        name: { en: "Jamun Flora", hi: "जामुन फ्लोरा" },
        shortDescription: {
            en: "A deep-toned honey from jamun (Indian blackberry) bloom, rich and dark.",
            hi: "जामुन के पुष्पों से बना गहरे रंग का समृद्ध शहद।",
        },
        description: {
            en: "Jamun Flora Honey is gathered from the bloom of the jamun (Indian blackberry) tree and pours a deeper, darker tone. Available for retail jars and wholesale supply — enquire on WhatsApp for current sizes, pricing and availability.",
            hi: "जामुन फ्लोरा शहद जामुन के पेड़ के पुष्पों से प्राप्त होता है और इसका रंग गहरा होता है। खुदरा और थोक दोनों के लिए उपलब्ध — आकार, मूल्य और उपलब्धता के लिए व्हाट्सऐप पर पूछताछ करें।",
        },
        image: jamunFloraImg,
        imageAlt: {
            en: "Kamru Ghati Jamun Flora Honey jars in 250 g and 500 g sizes",
            hi: "250 ग्राम और 500 ग्राम जार में कामरू घाटी जामुन फ्लोरा शहद",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
    {
        id: "chichri-flora",
        slug: "chichri-flora",
        name: { en: "Chichri Flora", hi: "चिचड़ी फ्लोरा" },
        shortDescription: {
            en: "A distinctive floral honey gathered from seasonal Chichri blooms in the Himachal ranges.",
            hi: "हिमाचल की पहाड़ियों में खिलने वाले मौसमी चिचड़ी पुष्पों से प्राप्त विशिष्ट शहद।",
        },
        description: {
            en: "Chichri Flora Honey is gathered from seasonal Chichri flower blooms in the ranges of Himachal Pradesh. Available in retail jars and wholesale supply — enquire on WhatsApp for current sizes, pricing and availability.",
            hi: "चिचड़ी फ्लोरा शहद हिमाचल प्रदेश की पहाड़ियों में खिलने वाले मौसमी चिचड़ी पुष्पों से एकत्र किया जाता है। खुदरा और थोक दोनों के लिए उपलब्ध — आकार, मूल्य और उपलब्धता के लिए व्हाट्सऐप पर पूछताछ करें।",
        },
        image: chichriFloraImg,
        imageAlt: {
            en: "Kamru Ghati Chichri Flora Honey jars in 250 g and 500 g sizes",
            hi: "250 ग्राम और 500 ग्राम जार में कामरू घाटी चिचड़ी फ्लोरा शहद",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
    {
        id: "tulsi-flora",
        slug: "tulsi-flora",
        name: { en: "Tulsi Flora", hi: "तुलसी फ्लोरा" },
        shortDescription: {
            en: "An aromatic single-flora honey drawn from tulsi (holy basil) blossoms.",
            hi: "तुलसी के पुष्पों से प्राप्त सुगंधित एकल-पुष्प शहद।",
        },
        description: {
            en: "Tulsi Flora Honey captures the gentle herbal aroma of tulsi blossoms, procured from the ranges of Himachal Pradesh. Available in retail jars and wholesale supply — enquire on WhatsApp for current sizes, pricing and availability.",
            hi: "तुलसी फ्लोरा शहद हिमाचल प्रदेश की पहाड़ियों में तुलसी के पुष्पों की सौम्य हर्बल सुगंध को समेटे हुए है। खुदरा और थोक दोनों के लिए उपलब्ध — आकार, मूल्य और उपलब्धता के लिए व्हाट्सऐप पर पूछताछ करें।",
        },
        image: tulsiFloraImg,
        imageAlt: {
            en: "Kamru Ghati Tulsi Flora Honey jars in 250 g and 500 g sizes",
            hi: "250 ग्राम और 500 ग्राम जार में कामरू घाटी तुलसी फ्लोरा शहद",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
    {
        id: "cream-honey",
        slug: "cream-honey",
        name: { en: "Cream Honey", hi: "क्रीम हनी" },
        shortDescription: {
            en: "Smooth, finely crystallized honey with a rich, velvety, spreadable texture.",
            hi: "मखमली, आसानी से फैलने वाली बनावट वाला चिकना और गाढ़ा क्रीमी शहद।",
        },
        description: {
            en: "Cream Honey is a naturally creamed honey with a smooth, spreadable texture that pairs cleanly with warm toast, rotis and everyday beverages without dripping. Enquire on WhatsApp for current sizes, pricing and availability.",
            hi: "क्रीम हनी चिकनी और मखमली बनावट वाला प्राकृतिक शहद है जो बिना टपके ब्रेड, रोटी या रोज़मर्रा के पेय के साथ आसानी से परोसा जा सकता है। आकार, मूल्य और उपलब्धता के लिए व्हाट्सऐप पर पूछताछ करें।",
        },
        image: creamHoneyImg,
        imageAlt: {
            en: "Kamru Ghati Cream Honey jars in 250 g and 500 g sizes",
            hi: "250 ग्राम और 500 ग्राम जार में कामरू घाटी क्रीम हनी",
        },
        sizes: STANDARD_SIZES.map((s) => ({ ...s })),
        active: true,
        wholesaleOpen: true,
    },
];

export function getProductBySlug(slug) {
    return PRODUCTS.find((p) => p.slug === slug && p.active) || null;
}
