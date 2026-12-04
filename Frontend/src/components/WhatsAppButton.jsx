import { MessageCircle } from "lucide-react";
import { isWhatsAppConfigured, WHATSAPP_NUMBER } from "../config";
import { buildWaUrl } from "../lib/whatsapp";
import { useLocale } from "../i18n/LocaleContext";

// Single component owns the "WhatsApp not configured" behaviour: when the
// business number is missing/invalid the action disables itself and explains,
// instead of generating a fake or broken link.
export function WhatsAppButton({
    message,
    label,
    className = "",
    testid = "whatsapp-enquiry-button",
    children,
}) {
    const { t } = useLocale();
    const url = buildWaUrl(WHATSAPP_NUMBER, message);

    if (!isWhatsAppConfigured || !url) {
        return (
            <div className="space-y-2">
                <button
                    type="button"
                    disabled
                    data-testid={`${testid}-disabled`}
                    className={`cursor-not-allowed bg-line text-clay ${className}`}
                >
                    <MessageCircle className="h-4 w-4" />
                    {label}
                </button>
                <p data-testid="whatsapp-setup-pending-note" className="text-xs text-clay">
                    <span className="font-semibold text-earth">{t.common.setupPendingTitle}.</span>{" "}
                    {t.common.setupPendingBody}
                </p>
            </div>
        );
    }

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={testid}
            className={`bg-gold text-white transition-colors duration-300 hover:bg-gold-hover ${className}`}
        >
            <MessageCircle className="h-4 w-4" />
            {children || label}
        </a>
    );
}

