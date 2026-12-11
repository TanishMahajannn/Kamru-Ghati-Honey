import { PRODUCTS, getProductBySlug } from "./products";
import { messages } from "../i18n/messages";

function collectShapeKeys(obj, prefix = "") {
    return Object.keys(obj).flatMap((key) => {
        const val = obj[key];
        const path = prefix ? `${prefix}.${key}` : key;
        if (val && typeof val === "object" && !Array.isArray(val)) {
            return collectShapeKeys(val, path);
        }
        return [path];
    });
}

describe("products catalogue", () => {
    it("has 6 active products with unique slugs and valid sizes", () => {
        expect(PRODUCTS.filter((p) => p.active)).toHaveLength(6);
        const slugs = PRODUCTS.map((p) => p.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
        for (const product of PRODUCTS) {
            expect(product.name.en).toBeTruthy();
            expect(product.name.hi).toBeTruthy();
            expect(product.image).toBeTruthy();
            expect(product.sizes.length).toBeGreaterThan(0);
            for (const size of product.sizes) {
                expect(size.grams).toBeGreaterThan(0);
                expect(size.label).toBeTruthy();
            }
        }
    });

    it("resolves all 6 varieties by slug and returns null for unknown slugs", () => {
        for (const slug of ["multi-flora", "lahul-spiti", "jamun", "chichri-flora", "tulsi-flora", "cream-honey"]) {
            expect(getProductBySlug(slug)?.slug).toBe(slug);
        }
        expect(getProductBySlug("non-existent-honey")).toBeNull();
    });
});

describe("i18n messages parity", () => {
    it("keeps English and Hindi dictionaries structurally aligned", () => {
        const enKeys = collectShapeKeys(messages.en);
        const hiKeys = collectShapeKeys(messages.hi);
        expect(hiKeys).toEqual(enKeys);
    });
});
