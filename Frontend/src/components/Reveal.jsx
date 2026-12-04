import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0, className = "", y = 28 }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduce ? false : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

// Masked line-by-line reveal used by the hero. Each line slides up out of an
// overflow-hidden mask — the signature on-load moment.
export function MaskedLine({ children, delay = 0, className = "" }) {
    const reduce = useReducedMotion();
    return (
        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span
                className={`block ${className}`}
                initial={reduce ? false : { y: "115%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.span>
        </span>
    );
}
