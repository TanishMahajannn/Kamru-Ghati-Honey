import { Hexagon } from "lucide-react";

export function Marquee({ items }) {
    const row = [...items, ...items];
    return (
        <div
            className="overflow-hidden border-y border-gold/25 bg-forest py-4"
            aria-label={items.join(" · ")}
            data-testid="editorial-marquee"
        >
            <div className="marquee-track flex w-max items-center gap-8 pr-8">
                {[0, 1].map((half) => (
                    <div key={half} className="flex items-center gap-8" aria-hidden={half === 1}>
                        {row.map((item, i) => (
                            <span
                                key={`${half}-${i}`}
                                className="flex items-center gap-8 whitespace-nowrap font-serif text-lg italic text-cream/90"
                            >
                                {item}
                                <Hexagon className="h-3 w-3 text-gold" fill="#D98E04" strokeWidth={0} />
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
