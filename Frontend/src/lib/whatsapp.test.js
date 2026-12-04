import { buildWaUrl, isValidWhatsAppNumber, retailMessage, wholesaleMessage } from "./whatsapp";

describe("isValidWhatsAppNumber", () => {
    it("accepts country-code digits only", () => {
        expect(isValidWhatsAppNumber("919876543210")).toBe(true);
    });
    it("rejects empty, short, plus-prefixed and spaced numbers", () => {
        expect(isValidWhatsAppNumber("")).toBe(false);
        expect(isValidWhatsAppNumber("12345")).toBe(false);
        expect(isValidWhatsAppNumber("+919876543210")).toBe(false);
        expect(isValidWhatsAppNumber("91 98765 43210")).toBe(false);
        expect(isValidWhatsAppNumber("012345678901")).toBe(false);
    });
});

describe("buildWaUrl", () => {
    it("builds an encoded wa.me URL", () => {
        const url = buildWaUrl("919876543210", "Hello Kamru Ghati Honey");
        expect(url).toBe("https://wa.me/919876543210?text=Hello%20Kamru%20Ghati%20Honey");
    });
    it("returns null for missing or invalid numbers", () => {
        expect(buildWaUrl("", "hi")).toBeNull();
        expect(buildWaUrl("abc", "hi")).toBeNull();
    });
    it("encodes multi-line messages", () => {
        const url = buildWaUrl("919876543210", "line one\nline two");
        expect(url).toContain("line%20one%0Aline%20two");
    });
});

describe("retailMessage", () => {
    it("includes product, size and quantity", () => {
        const msg = retailMessage({ productName: "Multi Flora", sizeLabel: "500 g", quantity: 2 });
        expect(msg).toContain("Multi Flora");
        expect(msg).toContain("500 g");
        expect(msg).toContain("quantity 2");
        expect(msg).toContain("confirm availability");
    });
    it("omits empty optional question", () => {
        const msg = retailMessage({ productName: "Jamun", sizeLabel: "250 g", quantity: 1, question: "  " });
        expect(msg).not.toContain("My question");
    });
});

describe("wholesaleMessage", () => {
    it("includes all wholesale fields", () => {
        const msg = wholesaleMessage({
            name: "Hill Stores",
            businessType: "Retailer",
            products: ["Multi Flora", "Jamun"],
            sizes: ["500 g"],
            quantity: "40 jars",
            location: "175001",
        });
        expect(msg).toContain("Hill Stores");
        expect(msg).toContain("Multi Flora, Jamun");
        expect(msg).toContain("175001");
        expect(msg).toContain("bulk pricing");
    });
});
