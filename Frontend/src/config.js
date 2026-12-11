// Business configuration. Unknown business details stay empty here and the UI
// hides or disables anything that depends on them. Fill these via environment
// variables before launch — never hardcode invented contact details.

const rawWhatsApp = process.env.REACT_APP_WHATSAPP_NUMBER || "";
const digits = rawWhatsApp.replace(/\D/g, "");

export const WHATSAPP_NUMBER = digits;
export const isWhatsAppConfigured = /^[1-9]\d{9,14}$/.test(digits);

export const BUSINESS = {
    name: "Kamru Ghati Honey",
    established: 2020,
    city: "Choti Kashi, Mandi",
    state: "Himachal Pradesh",
    country: "India",
    email: process.env.REACT_APP_BUSINESS_EMAIL || "",
    phone: process.env.REACT_APP_BUSINESS_PHONE || "",
    instagram: process.env.REACT_APP_INSTAGRAM_URL || "",
    facebook: process.env.REACT_APP_FACEBOOK_URL || "",
};
