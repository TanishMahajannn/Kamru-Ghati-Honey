import { formatPricePaise, clampQuantity, isValidQuantity } from "./format";

describe("formatPricePaise", () => {
    it("returns null for missing prices — never zero", () => {
        expect(formatPricePaise(null, "en")).toBeNull();
        expect(formatPricePaise(undefined, "en")).toBeNull();
        expect(formatPricePaise(0, "en")).toBeNull();
    });
    it("formats paise as INR", () => {
        expect(formatPricePaise(45000, "en")).toBe("₹450");
        expect(formatPricePaise(45050, "en")).toContain("450.50");
    });
    it("formats for the Hindi locale", () => {
        expect(formatPricePaise(45000, "hi")).toContain("450");
    });
});

describe("quantity validation", () => {
    it("clamps into range", () => {
        expect(clampQuantity(0)).toBe(1);
        expect(clampQuantity(999)).toBe(50);
        expect(clampQuantity("abc")).toBe(1);
        expect(clampQuantity(5)).toBe(5);
    });
    it("validates integers in range", () => {
        expect(isValidQuantity(1)).toBe(true);
        expect(isValidQuantity(50)).toBe(true);
        expect(isValidQuantity(0)).toBe(false);
        expect(isValidQuantity(51)).toBe(false);
        expect(isValidQuantity(2.5)).toBe(false);
    });
});
