const NUMBER_RE = /^[1-9]\d{9,14}$/;

export function isValidWhatsAppNumber(number) {
    return NUMBER_RE.test(number || "");
}

// Official wa.me click-to-chat URL with a properly encoded prefilled message.
// Returns null when the number is missing or invalid so callers can disable
// the action instead of producing a broken or fake link.
export function buildWaUrl(number, message) {
    if (!isValidWhatsAppNumber(number)) return null;
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function retailMessage({ productName, sizeLabel, quantity, pageUrl, question }) {
    const lines = [
        `Hello Kamru Ghati Honey, I would like to enquire about ${productName}, ${sizeLabel}, quantity ${quantity}.`,
        "Please confirm availability, final price and delivery charges.",
    ];
    if (pageUrl) lines.push(`Product: ${pageUrl}`);
    if (question && question.trim()) lines.push(`My question: ${question.trim()}`);
    return lines.join("\n");
}

export function wholesaleMessage({
    name,
    businessType,
    products,
    sizes,
    quantity,
    location,
    message,
}) {
    const lines = [
        "Hello Kamru Ghati Honey, I have a wholesale enquiry.",
        `Name / Business: ${name}`,
        `Buyer type: ${businessType}`,
        `Interested products: ${products.join(", ")}`,
        `Preferred sizes: ${sizes.join(", ")}`,
        `Estimated quantity: ${quantity}`,
        `Delivery location / PIN: ${location}`,
        "Please share bulk pricing and availability.",
    ];
    if (message && message.trim()) lines.push(`Message: ${message.trim()}`);
    return lines.join("\n");
}

export function genericMessage() {
    return "Hello Kamru Ghati Honey, I would like to know more about your honey.";
}
