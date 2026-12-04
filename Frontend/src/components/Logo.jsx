import logoImg from "../assets/logo.png";

export function LogoMark({ className = "h-10 w-10" }) {
    return (
        <img
            src={logoImg}
            alt=""
            aria-hidden="true"
            className={`${className} shrink-0 rounded-full object-contain`}
        />
    );
}

export function Logo({ compact = false }) {
    return (
        <span className="flex items-center gap-2.5" data-testid="brand-logo">
            <LogoMark className={compact ? "h-10 w-10" : "h-11 w-11"} />
            <span className="leading-none">
                <span className="block font-serif text-lg font-bold tracking-tight text-forest">
                    Kamru Ghati
                </span>
                <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-gold">
                    Honey · Est. 2020
                </span>
            </span>
        </span>
    );
}
