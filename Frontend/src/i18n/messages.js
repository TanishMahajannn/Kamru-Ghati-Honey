// Structured bilingual copy. Every customer-facing string lives here — never
// embed translated strings in components. Policies are clearly-labelled
// placeholders pending owner and legal review.

export const LOCALES = ["en", "hi"];
export const DEFAULT_LOCALE = "en";

export const messages = {
    en: {
        nav: {
            home: "Home",
            products: "Honey",
            about: "Our Story",
            wholesale: "Wholesale",
            contact: "Contact",
        },
        announcement: "Enquiries open across India · Est. 2020 · Choti Kashi, Mandi, Himachal Pradesh, India",
        hero: {
            overline: "Est. 2020 · Choti Kashi, Mandi, Himachal Pradesh, India",
            line1: "Honey from the",
            line2: "heart of Himachal.",
            sub: "Kamru Ghati Honey is a family-run honey house in Mandi — six distinctive varieties, retail jars and wholesale supply, with honest pricing confirmed on every enquiry.",
            ctaPrimary: "Explore Honey",
            ctaSecondary: "Wholesale Enquiry",
            scrollHint: "Scroll",
        },
        marquee: [
            "Est. 2020 · Choti Kashi, Mandi, Himachal Pradesh, India",
            "Six Honey Varieties",
            "Retail & Wholesale",
            "Enquiries Across India",
            "Family-Run Honey House",
        ],
        featured: {
            overline: "The Collection",
            title: "Six varieties, one family table",
            body: "Each variety is offered in 250 g, 500 g and 1 kg jars, subject to availability. Prices are confirmed directly on WhatsApp so you always receive the current rate.",
            cta: "View all honey",
        },
        story: {
            overline: "Our Story",
            title: "A family honey house in the Mandi hills",
            body: "Kamru Ghati Honey began in 2020 in Choti Kashi, Mandi, Himachal Pradesh, India. What started as a family business now serves retail customers and wholesale buyers across India — one honest jar at a time.",
            cta: "Read our story",
        },
        trust: {
            title: "What you can count on",
            items: [
                { title: "Established 2020", body: "A running family business, not a new experiment." },
                { title: "Choti Kashi, Mandi, Himachal Pradesh, India", body: "Rooted in the hills we are named after." },
                { title: "Retail & wholesale", body: "Single jars to bulk supply for shops and resellers." },
                { title: "Direct on WhatsApp", body: "You always talk to the family, never a bot." },
            ],
        },
        how: {
            overline: "How ordering works",
            title: "Three steps to your jar",
            steps: [
                { title: "Pick your honey", body: "Browse the collection and choose a variety and jar size." },
                { title: "Enquire on WhatsApp", body: "A prefilled message carries your selection to us — no accounts, no carts." },
                { title: "We confirm & deliver", body: "We confirm availability, final price, payment and delivery directly with you." },
            ],
        },
        faq: {
            overline: "Questions",
            title: "Frequently asked",
            items: [
                {
                    q: "How do I place an order?",
                    a: "Every product has an enquiry button that opens WhatsApp with your selection prefilled. We then confirm availability, the final price, payment method and delivery with you directly. An enquiry is not a confirmed order until we confirm it.",
                },
                {
                    q: "What sizes are available?",
                    a: "Our jars come in 250 g, 500 g and 1 kg. Availability of a specific variety in a specific size is confirmed when you enquire.",
                },
                {
                    q: "Why are prices not listed?",
                    a: "Prices are confirmed on enquiry so you always receive the current rate for your variety, size and location — including delivery charges where applicable.",
                },
                {
                    q: "Do you deliver across India?",
                    a: "We intend to serve customers across India. Serviceability and courier charges for your PIN code are confirmed on WhatsApp before you pay anything.",
                },
                {
                    q: "Do you supply shops and resellers?",
                    a: "Yes. Retailers, distributors, resellers and bulk buyers can use our wholesale enquiry form to tell us what they need, and we respond with availability and terms.",
                },
            ],
        },
        contactStrip: {
            title: "Talk to the family",
            body: "Questions about a variety, a bulk requirement or delivery to your PIN code — message us directly.",
            cta: "Contact us",
        },
        productsPage: {
            overline: "The Collection",
            title: "Honey varieties",
            body: "Six varieties from the Kamru Ghati collection. Select a jar to see sizes and start an enquiry.",
            emptyTitle: "No honey matches that filter",
            emptyBody: "Try a different variety or view the full collection.",
        },
        detail: {
            backToProducts: "All honey",
            selectSize: "Choose a size",
            qtyLabel: "Quantity",
            priceLabel: "Price",
            priceOnEnquiry: "Price on enquiry",
            availabilityUnknown: "Availability confirmed on enquiry",
            inStock: "Available",
            outOfStock: "Currently out of stock",
            enquire: "Enquire on WhatsApp",
            enquireNote: "Opens WhatsApp with your selection prefilled. Nothing is ordered until we confirm with you.",
            questionPlaceholder: "Add a question (optional)",
            notFoundTitle: "This jar is not on the shelf",
            notFoundBody: "The product you are looking for does not exist or is not active.",
            wholesaleHint: "Buying in bulk? Use the wholesale enquiry.",
        },
        about: {
            overline: "Our Story",
            title: "From Mandi, with honey",
            para1: "Kamru Ghati Honey was established in 2020 in Choti Kashi, Mandi, Himachal Pradesh, India. We are a family-run business, and this website is how we bring our jars from the hills to homes and shops across India.",
            para2: "Today we offer six honey varieties — Multi Flora, Herbs of Lahaul & Spiti, Jamun Flora, Chichri Flora, Tulsi Flora and Cream Honey — in 250 g, 500 g and 1 kg jars, serving both retail customers and wholesale buyers.",
            para3: "The full story of the family and how each variety is sourced is being written down carefully. We will publish it here rather than rush a pretty tale — this section will grow as the family approves it.",
            placeholderNote: "Owner note: add the founder's name, family history and sourcing practices here once approved. Do not publish unverified origin or purity claims.",
            factsTitle: "The facts, plainly",
            facts: [
                { k: "Established", v: "2020" },
                { k: "Location", v: "Choti Kashi, Mandi, Himachal Pradesh, India" },
                { k: "Varieties", v: "Multi Flora · Herbs of Lahaul & Spiti · Jamun Flora · Chichri Flora · Tulsi Flora · Cream Honey" },
                { k: "Jar sizes", v: "250 g · 500 g · 1 kg" },
                { k: "Customers", v: "Retail & wholesale" },
            ],
        },
        wholesale: {
            overline: "Wholesale",
            title: "Stock Kamru Ghati Honey",
            intro: "Retailers, distributors, resellers and bulk buyers — tell us what you need and we will confirm availability, bulk pricing and delivery terms directly on WhatsApp.",
            name: "Your name / business name",
            businessType: "You are a",
            types: ["Retailer", "Distributor", "Reseller", "Other bulk buyer"],
            productsLabel: "Interested varieties",
            sizesLabel: "Preferred sizes",
            quantityLabel: "Estimated quantity",
            quantityPlaceholder: "e.g. 50 jars of 500 g",
            locationLabel: "Delivery location / PIN code",
            messageLabel: "Message",
            optional: "optional",
            submit: "Send wholesale enquiry",
            sending: "Opening WhatsApp…",
            note: "Submitting opens WhatsApp with your enquiry prefilled. Your details are not stored on this website. Minimum order quantities and wholesale terms are confirmed during the conversation.",
            errors: {
                name: "Please enter your name or business name.",
                businessType: "Please choose your buyer type.",
                products: "Select at least one variety.",
                sizes: "Select at least one size.",
                quantity: "Tell us the quantity you have in mind.",
                location: "Please enter your delivery location or PIN code.",
            },
        },
        contact: {
            overline: "Contact",
            title: "We answer ourselves",
            body: "No call centres, no ticket queues. Reach the family directly through any channel below.",
            whatsapp: "WhatsApp",
            phone: "Phone",
            email: "Email",
            address: "Address",
            addressValue: "Choti Kashi, Mandi, Himachal Pradesh, India",
            social: "Follow us",
            pending: "Being set up — check back soon.",
        },
        common: {
            setupPendingTitle: "Ordering is being set up",
            setupPendingBody: "Our WhatsApp ordering line is being connected. Please check back shortly — the rest of the catalogue works as usual.",
            priceOnEnquiry: "Price on enquiry",
            priceFrom: "From",
            viewDetails: "View",
            sizes: "Sizes",
            relatedProducts: "You may also like",
            placeholderPhoto: "Placeholder photograph",
            allVarieties: "All varieties",
        },
        policies: {
            overline: "Policies",
            updatedNote: "Draft placeholder — this page must be reviewed and approved by the business owner against actual practices and applicable Indian regulations before launch.",
            pages: {
                privacy: {
                    title: "Privacy Policy",
                    sections: [
                        {
                            h: "What this website collects",
                            b: "This website does not require an account and does not store your personal details. Enquiries are sent through WhatsApp using your own WhatsApp account, and any details you share there are governed by WhatsApp's own policies and our direct conversation with you.",
                        },
                        {
                            h: "How we use enquiry details",
                            b: "Details you share in an enquiry (such as your name, quantity and delivery location) are used only to respond to that enquiry and complete your order. Placeholder — final wording to be approved by the owner before launch.",
                        },
                        {
                            h: "Questions",
                            b: "For any privacy question, contact us through the details on our Contact page.",
                        },
                    ],
                },
                terms: {
                    title: "Terms & Conditions",
                    sections: [
                        {
                            h: "Enquiries, not orders",
                            b: "Using a WhatsApp enquiry button does not place an order. An order exists only after Kamru Ghati Honey confirms availability, final price, payment and delivery with you.",
                        },
                        {
                            h: "Product information",
                            b: "We work to keep variety names, sizes and descriptions accurate. Prices are confirmed at the time of enquiry and may change without notice on this page. Placeholder — final wording to be approved by the owner before launch.",
                        },
                    ],
                },
                shipping: {
                    title: "Shipping & Delivery",
                    sections: [
                        {
                            h: "Where we deliver",
                            b: "We intend to serve customers across India. Serviceability for your PIN code and the applicable courier charges are confirmed on WhatsApp before you pay. Placeholder — final wording to be approved by the owner before launch.",
                        },
                        {
                            h: "Damaged jars",
                            b: "If a jar arrives damaged, message us on WhatsApp with a photograph and we will work with you on a replacement or refund. Placeholder — final policy to be approved by the owner before launch.",
                        },
                    ],
                },
                refunds: {
                    title: "Cancellation & Refunds",
                    sections: [
                        {
                            h: "Cancellations",
                            b: "Because every order is confirmed personally, you can cancel at any point before payment and dispatch by telling us on WhatsApp. Placeholder — final policy to be approved by the owner before launch.",
                        },
                        {
                            h: "Refunds",
                            b: "Refund terms for paid orders will be published here once approved by the owner. Placeholder — do not treat this page as the final policy.",
                        },
                    ],
                },
            },
        },
        footer: {
            tagline: "A family-run honey house from Choti Kashi, Mandi, Himachal Pradesh, India — est. 2020.",
            explore: "Explore",
            policies: "Policies",
            contact: "Contact",
            rights: "All rights reserved.",
            craftedIn: "Choti Kashi, Mandi, Himachal Pradesh, India",
        },
        notFound: {
            title: "This page wandered off the trail",
            body: "The page you are looking for does not exist.",
            cta: "Back to home",
        },
    },

    hi: {
        nav: {
            home: "होम",
            products: "शहद",
            about: "हमारी कहानी",
            wholesale: "थोक",
            contact: "संपर्क",
        },
        announcement: "पूरे भारत में पूछताछ खुली है · स्थापना 2020 · छोटी काशी, मंडी, हिमाचल प्रदेश, भारत",
        hero: {
            overline: "स्थापना 2020 · छोटी काशी, मंडी, हिमाचल प्रदेश, भारत",
            line1: "हिमाचल की वादियों से,",
            line2: "आपके लिए शहद।",
            sub: "कामरू घाटी हनी मंडी का एक पारिवारिक शहद घराना है — छह विशिष्ट किस्में, खुदरा जार और थोक आपूर्ति, हर पूछताछ पर स्पष्ट मूल्य की पुष्टि।",
            ctaPrimary: "शहद देखें",
            ctaSecondary: "थोक पूछताछ",
            scrollHint: "स्क्रॉल करें",
        },
        marquee: [
            "स्थापना 2020 · छोटी काशी, मंडी, हिमाचल प्रदेश, भारत",
            "छह शहद किस्में",
            "खुदरा और थोक",
            "पूरे भारत में पूछताछ",
            "पारिवारिक शहद घराना",
        ],
        featured: {
            overline: "हमारा संग्रह",
            title: "छह किस्में, एक पारिवारिक मेज़",
            body: "हर किस्म 250 ग्रा, 500 ग्रा और 1 किग्रा जार में उपलब्ध कराई जाती है, उपलब्धता के अनुसार। मूल्य सीधे व्हाट्सऐप पर तय किया जाता है ताकि आपको हमेशा वर्तमान दर मिले।",
            cta: "सारा शहद देखें",
        },
        story: {
            overline: "हमारी कहानी",
            title: "मंडी की पहाड़ियों का पारिवारिक शहद घराना",
            body: "कामरू घाटी हनी की शुरुआत 2020 में छोटी काशी, मंडी, हिमाचल प्रदेश, भारत से हुई। एक पारिवारिक व्यवसाय से शुरू होकर आज हम पूरे भारत में खुदरा ग्राहकों और थोक खरीदारों तक पहुँचते हैं — एक ईमानदार जार एक बार में।",
            cta: "पूरी कहानी पढ़ें",
        },
        trust: {
            title: "जिन बातों पर भरोसा कर सकते हैं",
            items: [
                { title: "स्थापना 2020", body: "कोई नया प्रयोग नहीं, चलता हुआ पारिवारिक व्यवसाय।" },
                { title: "छोटी काशी, मंडी, हिमाचल प्रदेश, भारत", body: "उन्हीं पहाड़ियों से जुड़े, जिनके नाम पर हम हैं।" },
                { title: "खुदरा और थोक", body: "एक जार से लेकर दुकानों और रीसेलरों की थोक आपूर्ति तक।" },
                { title: "सीधे व्हाट्सऐप पर", body: "आपकी बात सीधे परिवार से होती है, किसी बॉट से नहीं।" },
            ],
        },
        how: {
            overline: "ऑर्डर कैसे करें",
            title: "आपके जार तक तीन कदम",
            steps: [
                { title: "अपना शहद चुनें", body: "संग्रह देखें और किस्म व जार का आकार चुनें।" },
                { title: "व्हाट्सऐप पर पूछताछ करें", body: "आपकी पसंद पहले से भरे संदेश के साथ हम तक पहुँचती है — न अकाउंट, न कार्ट।" },
                { title: "हम पुष्टि कर डिलीवर करते हैं", body: "उपलब्धता, अंतिम मूल्य, भुगतान और डिलीवरी की पुष्टि सीधे आपसे करते हैं।" },
            ],
        },
        faq: {
            overline: "सवाल",
            title: "अक्सर पूछे जाने वाले",
            items: [
                {
                    q: "ऑर्डर कैसे करूँ?",
                    a: "हर उत्पाद पर पूछताछ बटन व्हाट्सऐप को आपकी पसंद के साथ खोलता है। इसके बाद हम उपलब्धता, अंतिम मूल्य, भुगतान और डिलीवरी की पुष्टि करते हैं। जब तक हम पुष्टि न करें, पूछताछ ऑर्डर नहीं होती।",
                },
                {
                    q: "कौन से आकार उपलब्ध हैं?",
                    a: "हमारे जार 250 ग्रा, 500 ग्रा और 1 किग्रा में आते हैं। किसी किस्म के किसी आकार की उपलब्धता पूछताछ पर पुष्ट की जाती है।",
                },
                {
                    q: "कीमतें क्यों नहीं लिखी हैं?",
                    a: "मूल्य पूछताछ पर तय होता है ताकि आपकी किस्म, आकार और स्थान के अनुसार वर्तमान दर मिले — जहाँ लागू हो, डिलीवरी शुल्क सहित।",
                },
                {
                    q: "क्या पूरे भारत में डिलीवरी होती है?",
                    a: "हमारा इरादा पूरे भारत में सेवा देना है। आपके पिन कोड की सुविधा और कूरियर शुल्क भुगतान से पहले व्हाट्सऐप पर पुष्ट किया जाता है।",
                },
                {
                    q: "क्या दुकानों और रीसेलरों को आपूर्ति करते हैं?",
                    a: "हाँ। खुदरा विक्रेता, वितरक, रीसेलर और थोक खरीदार हमारे थोक पूछताछ फ़ॉर्म से अपनी ज़रूरत बता सकते हैं, और हम उपलब्धता व शर्तों के साथ जवाब देते हैं।",
                },
            ],
        },
        contactStrip: {
            title: "परिवार से सीधे बात करें",
            body: "किसी किस्म, थोक ज़रूरत या अपने पिन कोड की डिलीवरी के बारे में — हमें सीधे संदेश भेजें।",
            cta: "संपर्क करें",
        },
        productsPage: {
            overline: "हमारा संग्रह",
            title: "शहद की किस्में",
            body: "कामरू घाटी संग्रह की छह किस्में। आकार देखने और पूछताछ शुरू करने के लिए जार चुनें।",
            emptyTitle: "इस फ़िल्टर से कोई शहद नहीं मिला",
            emptyBody: "कोई दूसरी किस्म चुनें या पूरा संग्रह देखें।",
        },
        detail: {
            backToProducts: "सारा शहद",
            selectSize: "आकार चुनें",
            qtyLabel: "मात्रा",
            priceLabel: "मूल्य",
            priceOnEnquiry: "मूल्य पूछताछ पर",
            availabilityUnknown: "उपलब्धता पूछताछ पर पुष्ट होगी",
            inStock: "उपलब्ध है",
            outOfStock: "फ़िलहाल उपलब्ध नहीं",
            enquire: "व्हाट्सऐप पर पूछताछ करें",
            enquireNote: "व्हाट्सऐप आपकी पसंद के साथ खुलेगा। जब तक हम पुष्टि न करें, कुछ भी ऑर्डर नहीं होता।",
            questionPlaceholder: "कोई सवाल जोड़ें (वैकल्पिक)",
            notFoundTitle: "यह जार शेल्फ पर नहीं है",
            notFoundBody: "आप जो उत्पाद खोज रहे हैं वह मौजूद नहीं है या सक्रिय नहीं है।",
            wholesaleHint: "थोक में खरीदना है? थोक पूछताछ का उपयोग करें।",
        },
        about: {
            overline: "हमारी कहानी",
            title: "मंडी से, शहद के साथ",
            para1: "कामरू घाटी हनी की स्थापना 2020 में छोटी काशी, मंडी, हिमाचल प्रदेश, भारत में हुई। हम एक पारिवारिक व्यवसाय हैं, और यह वेबसाइट हमारे जार को पहाड़ों से पूरे भारत के घरों और दुकानों तक पहुँचाने का माध्यम है।",
            para2: "आज हम छह शहद किस्में — मल्टी फ्लोरा, लाहौल और स्पीति की जड़ी-बूटियाँ, जामुन फ्लोरा, चिचड़ी फ्लोरा, तुलसी फ्लोरा और क्रीम हनी — 250 ग्रा, 500 ग्रा और 1 किग्रा जार में पेश करते हैं, खुदरा ग्राहकों और थोक खरीदारों दोनों के लिए।",
            para3: "परिवार की पूरी कहानी और हर किस्म की स्रोत-प्रक्रिया को हम सावधानी से लिख रहे हैं। जल्दबाज़ी में कोई कहानी गढ़ने के बजाय यह भाग परिवार की स्वीकृति के साथ बढ़ेगा।",
            placeholderNote: "मालिक के लिए नोट: स्वीकृति के बाद यहाँ संस्थापक का नाम, पारिवारिक इतिहास और स्रोत-विवरण जोड़ें। बिना सत्यापन के कोई मूल या शुद्धता का दावा प्रकाशित न करें।",
            factsTitle: "तथ्य, साफ़-साफ़",
            facts: [
                { k: "स्थापना", v: "2020" },
                { k: "स्थान", v: "छोटी काशी, मंडी, हिमाचल प्रदेश, भारत" },
                { k: "किस्में", v: "मल्टी फ्लोरा · लाहौल और स्पीति की जड़ी-बूटियाँ · जामुन फ्लोरा · चिचड़ी फ्लोरा · तुलसी फ्लोरा · क्रीम हनी" },
                { k: "जार आकार", v: "250 ग्रा · 500 ग्रा · 1 किग्रा" },
                { k: "ग्राहक", v: "खुदरा और थोक" },
            ],
        },
        wholesale: {
            overline: "थोक",
            title: "कामरू घाटी हनी को अपनी दुकान तक पहुँचाएँ",
            intro: "खुदरा विक्रेता, वितरक, रीसेलर और थोक खरीदार — हमें अपनी ज़रूरत बताएँ और हम उपलब्धता, थोक मूल्य और डिलीवरी की शर्तें सीधे व्हाट्सऐप पर पुष्ट करेंगे।",
            name: "आपका नाम / व्यवसाय का नाम",
            businessType: "आप हैं",
            types: ["खुदरा विक्रेता", "वितरक", "रीसेलर", "अन्य थोक खरीदार"],
            productsLabel: "रुचि वाली किस्में",
            sizesLabel: "पसंदीदा आकार",
            quantityLabel: "अनुमानित मात्रा",
            quantityPlaceholder: "जैसे 500 ग्रा के 50 जार",
            locationLabel: "डिलीवरी स्थान / पिन कोड",
            messageLabel: "संदेश",
            optional: "वैकल्पिक",
            submit: "थोक पूछताछ भेजें",
            sending: "व्हाट्सऐप खुल रहा है…",
            note: "सबमिट करने पर व्हाट्सऐप आपकी पूछताछ के साथ खुलेगा। आपकी जानकारी इस वेबसाइट पर सहेजी नहीं जाती। न्यूनतम ऑर्डर मात्रा और थोक शर्तें बातचीत में तय होती हैं।",
            errors: {
                name: "कृपया अपना या व्यवसाय का नाम लिखें।",
                businessType: "कृपया अपना खरीदार प्रकार चुनें।",
                products: "कम से कम एक किस्म चुनें।",
                sizes: "कम से कम एक आकार चुनें।",
                quantity: "कृपया अनुमानित मात्रा बताएं।",
                location: "कृपया डिलीवरी स्थान या पिन कोड लिखें।",
            },
        },
        contact: {
            overline: "संपर्क",
            title: "जवाब हम खुद देते हैं",
            body: "न कॉल सेंटर, न टिकट की कतार। नीचे दिए किसी भी माध्यम से सीधे परिवार से बात करें।",
            whatsapp: "व्हाट्सऐप",
            phone: "फ़ोन",
            email: "ईमेल",
            address: "पता",
            addressValue: "छोटी काशी, मंडी, हिमाचल प्रदेश, भारत",
            social: "हमें फ़ॉलो करें",
            pending: "जल्द जोड़ा जा रहा है — थोड़ी देर बाद देखें।",
        },
        common: {
            setupPendingTitle: "ऑर्डरिंग सेटअप जारी है",
            setupPendingBody: "हमारी व्हाट्सऐप ऑर्डरिंग लाइन जुड़ रही है। कृपया थोड़ी देर बाद देखें — बाकी कैटलॉग सामान्य रूप से काम कर रहा है।",
            priceOnEnquiry: "मूल्य पूछताछ पर",
            priceFrom: "शुरुआती",
            viewDetails: "देखें",
            sizes: "आकार",
            relatedProducts: "ये भी पसंद आ सकते हैं",
            placeholderPhoto: "प्लेसहोल्डर तस्वीर",
            allVarieties: "सभी किस्में",
        },
        policies: {
            overline: "नीतियाँ",
            updatedNote: "मसौदा प्लेसहोल्डर — लॉन्च से पहले इस पृष्ठ की समीक्षा व्यवसाय मालिक द्वारा वास्तविक प्रथाओं और लागू भारतीय नियमों के अनुरूप करनी आवश्यक है।",
            pages: {
                privacy: {
                    title: "गोपनीयता नीति",
                    sections: [
                        {
                            h: "यह वेबसाइट क्या एकत्र करती है",
                            b: "इस वेबसाइट पर अकाउंट की ज़रूरत नहीं है और आपकी निजी जानकारी सहेजी नहीं जाती। पूछताछ आपके अपने व्हाट्सऐप खाते से होती है, और वहाँ साझा विवरण व्हाट्सऐप की नीतियों और हमारी सीधी बातचीत के अधीन होता है।",
                        },
                        {
                            h: "पूछताछ विवरण का उपयोग",
                            b: "पूछताछ में साझा विवरण (जैसे नाम, मात्रा, डिलीवरी स्थान) केवल उसी पूछताछ और ऑर्डर को पूरा करने के लिए उपयोग होता है। प्लेसहोल्डर — अंतिम शब्दावली लॉन्च से पहले मालिक द्वारा स्वीकृत होगी।",
                        },
                        {
                            h: "सवाल",
                            b: "गोपनीयता से जुड़े किसी भी सवाल के लिए संपर्क पृष्ठ पर दिए माध्यम से हमसे बात करें।",
                        },
                    ],
                },
                terms: {
                    title: "नियम और शर्तें",
                    sections: [
                        {
                            h: "पूछताछ, ऑर्डर नहीं",
                            b: "व्हाट्सऐप पूछताछ बटन दबाने से ऑर्डर नहीं बनता। ऑर्डर तभी माना जाता है जब कामरू घाटी हनी उपलब्धता, अंतिम मूल्य, भुगतान और डिलीवरी की पुष्टि आपसे कर ले।",
                        },
                        {
                            h: "उत्पाद जानकारी",
                            b: "हम किस्मों के नाम, आकार और विवरण सटीक रखने का प्रयास करते हैं। मूल्य पूछताछ के समय पुष्ट होता है और बिना सूचना बदल सकता है। प्लेसहोल्डर — अंतिम शब्दावली लॉन्च से पहले मालिक द्वारा स्वीकृत होगी।",
                        },
                    ],
                },
                shipping: {
                    title: "शिपिंग और डिलीवरी",
                    sections: [
                        {
                            h: "कहाँ डिलीवरी होती है",
                            b: "हमारा इरादा पूरे भारत में सेवा देना है। आपके पिन कोड की सुविधा और कूरियर शुल्क भुगतान से पहले व्हाट्सऐप पर पुष्ट किया जाता है। प्लेसहोल्डर — अंतिम शब्दावली लॉन्च से पहले मालिक द्वारा स्वीकृत होगी।",
                        },
                        {
                            h: "क्षतिग्रस्त जार",
                            b: "यदि जार क्षतिग्रस्त पहुँचे, तो तस्वीर के साथ व्हाट्सऐप पर संदेश भेजें और हम बदली या धनवापसी पर साथ मिलकर काम करेंगे। प्लेसहोल्डर — अंतिम नीति लॉन्च से पहले मालिक द्वारा स्वीकृत होगी।",
                        },
                    ],
                },
                refunds: {
                    title: "रद्दीकरण और धनवापसी",
                    sections: [
                        {
                            h: "रद्दीकरण",
                            b: "चूँकि हर ऑर्डर व्यक्तिगत रूप से पुष्ट होता है, भुगतान और डिस्पैच से पहले कभी भी व्हाट्सऐप पर बताकर रद्द कर सकते हैं। प्लेसहोल्डर — अंतिम नीति लॉन्च से पहले मालिक द्वारा स्वीकृत होगी।",
                        },
                        {
                            h: "धनवापसी",
                            b: "भुगतान किए गए ऑर्डर की धनवापसी शर्तें मालिक की स्वीकृति के बाद यहाँ प्रकाशित होंगी। प्लेसहोल्डर — इसे अंतिम नीति न मानें।",
                        },
                    ],
                },
            },
        },
        footer: {
            tagline: "छोटी काशी, मंडी, हिमाचल प्रदेश, भारत का पारिवारिक शहद घराना — स्थापना 2020।",
            explore: "देखें",
            policies: "नीतियाँ",
            contact: "संपर्क",
            rights: "सर्वाधिकार सुरक्षित।",
            craftedIn: "छोटी काशी, मंडी, हिमाचल प्रदेश, भारत",
        },
        notFound: {
            title: "यह पृष्ठ रास्ते से भटक गया",
            body: "आप जो पृष्ठ खोज रहे हैं वह मौजूद नहीं है।",
            cta: "होम पर वापस जाएँ",
        },
    },
};
