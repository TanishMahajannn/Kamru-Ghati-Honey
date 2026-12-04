import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { isWhatsAppConfigured, WHATSAPP_NUMBER } from "../config";
import { buildWaUrl, genericMessage } from "../lib/whatsapp";

export function StickyWhatsAppFab() {
    if (!isWhatsAppConfigured) return null;
    const url = buildWaUrl(WHATSAPP_NUMBER, genericMessage());
    if (!url) return null;

    return (
        <motion.a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="sticky-whatsapp-fab"
            aria-label="Chat with Kamru Ghati Honey on WhatsApp"
            className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white shadow-[0_10px_30px_rgba(217,142,4,0.45)] transition-transform duration-300 hover:scale-105"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-cream bg-forest" />
            </span>
            <MessageCircle className="h-6 w-6" />
        </motion.a>
    );
}
