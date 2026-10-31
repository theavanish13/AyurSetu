// Help Centre content. Used by /help, /help/[category] and the "Need help?" assistant.
// Only link to routes that exist; policy figures mirror the site's published copy.

export interface HelpCategory {
  slug: string;
  title: string;
  icon: string;
  blurb: string;
}

export type HelpLink = [label: string, href: string];

export interface HelpFaq {
  id: string;
  category: string;
  q: string;
  a: string;
  links?: HelpLink[];
  /** Extra search terms, including common alternate spellings. */
  keywords?: string[];
  popular?: boolean;
}

export const HELP_CATEGORIES: HelpCategory[] = [
  { slug: "licensing", title: "AYUSH licensing", icon: "doccheck", blurb: "Licences, classification, fees, timelines and case tracking." },
  { slug: "selling", title: "Selling on AyurSetu", icon: "factory", blurb: "Seller registration, verification, documents and plans." },
  { slug: "orders-returns", title: "Orders & returns", icon: "box", blurb: "Delivery, returns, refunds and complaints." },
  { slug: "wholesale", title: "Wholesale & distributors", icon: "truck", blurb: "Distributor accounts, quotes and bulk buying." },
  { slug: "account", title: "Account & login", icon: "user", blurb: "Sign-up, passwords, one-time codes and verification." },
  { slug: "products-safety", title: "Products & claims", icon: "shield", blurb: "How listings are reviewed and what “approved for listing” means." },
];

export const HELP_FAQS: HelpFaq[] = [
  // ---- Licensing ----
  {
    id: "licence-which",
    category: "licensing",
    q: "How do I know which licence my product needs?",
    a: "It depends on the formulation, the intended use and the claims on your label, not the product name. Products meant to treat conditions or based on classical formulations usually follow the ASU drug route; wellbeing products described as food follow the FSSAI route; skin and personal care products follow the cosmetics route. The free classification checker gives an indicative answer in four questions.",
    links: [["Classification checker", "/services/classification-checker"], ["Product Classification service", "/services/product-classification"]],
    keywords: ["classification", "category", "drug", "supplement", "cosmetic", "fssai", "which licence"],
    popular: true,
  },
  {
    id: "licence-fees",
    category: "licensing",
    q: "How much does licensing help cost?",
    a: "Each service has a fixed starting fee: classification from ₹2,999, loan licence support from ₹14,999 and manufacturing licence assistance from ₹24,999. Government fees are paid to the authority and are shown separately on your quotation. The fee estimator gives an instant indicative total.",
    links: [["Fee estimator", "/services#services-estimate"], ["All services", "/services"]],
    keywords: ["price", "cost", "charges", "fee", "kitna", "paisa", "quotation"],
    popular: true,
  },
  {
    id: "licence-time",
    category: "licensing",
    q: "How long does a licence take?",
    a: "Indicative timelines are 4–8 weeks for a manufacturing licence, 3–5 weeks for a loan licence and 3 working days for a classification opinion. The authority sets the actual decision time, so these are estimates, not promises.",
    links: [["Manufacturing Licence", "/services/manufacturing-licence"], ["Loan Licence", "/services/loan-licence"]],
    keywords: ["timeline", "duration", "weeks", "how long", "turnaround"],
  },
  {
    id: "licence-guarantee",
    category: "licensing",
    q: "Can you guarantee that my licence will be approved?",
    a: "No. Licences are granted only by the relevant State Licensing Authority. We prepare complete, accurate applications and respond to authority queries quickly, but we never guarantee an outcome.",
    keywords: ["guarantee", "approval", "approved", "promise"],
  },
  {
    id: "licence-track",
    category: "licensing",
    q: "How do I track my licensing case?",
    a: "Use the case tracker with your AS-REG reference number. It shows the current stage, the next action, who is responsible and your document history.",
    links: [["Track a licensing case", "/services/track"]],
    keywords: ["track", "status", "case", "AS-REG", "application status"],
    popular: true,
  },

  // ---- Selling ----
  {
    id: "sell-no-licence",
    category: "selling",
    q: "I don’t have a manufacturing licence yet. Can I still register as a seller?",
    a: "Yes. Register your business and choose “Not licensed yet”. We flag your account for licensing support, and you can list products once the licence or registration that applies to them is in place.",
    links: [["Start registration", "/manufacturers/register"], ["Regulatory assistance", "/manufacturers/regulatory-assistance"]],
    keywords: ["seller", "register", "manufacturer", "not licensed", "licence required"],
    popular: true,
  },
  {
    id: "sell-verification",
    category: "selling",
    q: "How long does seller verification take, and how do I check progress?",
    a: "Most applications are reviewed within 2–3 working days. If anything needs correcting we tell you exactly what, and you can respond from the tracker using your AS-MFR reference and the email or mobile you registered with.",
    links: [["Track a seller application", "/manufacturers/track"]],
    keywords: ["verification", "AS-MFR", "review", "onboarding", "corrections"],
  },
  {
    id: "sell-documents",
    category: "selling",
    q: "Which documents do I need to register?",
    a: "A PAN card and facility address proof are required. A GST certificate is needed where applicable, and your manufacturing or loan licence is required before products can be listed. A GMP certificate is optional. Files can be PDF, JPG or PNG up to 10 MB each.",
    links: [["Start registration", "/manufacturers/register"]],
    keywords: ["pan", "gst", "gstin", "documents", "upload", "licence copy"],
  },
  {
    id: "sell-plans",
    category: "selling",
    q: "What do the seller plans cost?",
    a: "Starter is free with up to 10 listings. Growth is ₹2,499 a month with 100 listings, distributor enquiries and priority review. Enterprise is custom-priced for multiple facilities and large catalogues. Marketplace commission applies to sales under the seller agreement.",
    links: [["Compare plans", "/manufacturers"]],
    keywords: ["plan", "pricing", "starter", "growth", "enterprise", "commission", "listing"],
  },
  {
    id: "sell-held",
    category: "selling",
    q: "Why was my product held for review?",
    a: "Listings with unsupported or disease-treatment claims are held until the wording is corrected. Each product is reviewed on its own, even for verified sellers, so a verified business does not mean every product is approved.",
    keywords: ["held", "rejected", "claims", "listing review", "moderation"],
  },

  // ---- Orders & returns ----
  {
    id: "order-delivery",
    category: "orders-returns",
    q: "When will my order ship, and is delivery free?",
    a: "Orders ship within 2 working days of confirmation. Delivery is free above ₹499.",
    keywords: ["shipping", "delivery", "dispatch", "courier", "free delivery", "track order", "where is my order"],
    popular: true,
  },
  {
    id: "order-returns",
    category: "orders-returns",
    q: "What is the returns and refund policy?",
    a: "Unopened items can be returned within 7 days of delivery. Refunds go back to the original payment method within 7 working days of the return being received. Some statutory medicines may have restrictions.",
    keywords: ["return", "refund", "cancel", "replace", "money back"],
    popular: true,
  },
  {
    id: "order-problem",
    category: "orders-returns",
    q: "Something is wrong with my order. Who do I contact?",
    a: "Send us a message with the Marketplace topic and your order number. We reply within one working day, and urgent order issues are answered the same day.",
    links: [["Contact us", "/contact"]],
    keywords: ["damaged", "wrong item", "missing", "problem", "issue", "order number"],
  },
  {
    id: "order-complaint",
    category: "orders-returns",
    q: "How do I make a complaint about a product or seller?",
    a: "Use the Marketplace topic on the contact page or write to our grievance officer at grievance@ayursetu.com with your order or case reference. We acknowledge complaints within 48 hours and aim to resolve them within one month.",
    links: [["Contact us", "/contact"]],
    keywords: ["grievance", "complaint", "escalate", "officer"],
  },

  // ---- Wholesale ----
  {
    id: "wholesale-who",
    category: "wholesale",
    q: "Who can buy wholesale?",
    a: "Registered distributors. Create a distributor account to see wholesale pricing and minimum order quantities, backed by verified batch testing.",
    links: [["Create a distributor account", "/register"]],
    keywords: ["distributor", "bulk", "b2b", "moq", "wholesale price"],
  },
  {
    id: "wholesale-quotes",
    category: "wholesale",
    q: "How do wholesale quotes work?",
    a: "You build a quote list from the wholesale catalogue, suppliers reply, and you confirm the order and track dispatch. Suppliers aim to reply within 2 working days.",
    keywords: ["quote", "rfq", "supplier", "quotation", "catalogue"],
  },

  // ---- Account ----
  {
    id: "account-create",
    category: "account",
    q: "How do I create an account?",
    a: "Customers and distributors can register with an email, mobile number and password, then confirm their email with a 6-digit code. Manufacturers and brand owners register through seller onboarding instead, which creates the login and verifies the business together.",
    links: [["Create an account", "/register"], ["Seller registration", "/manufacturers/register"]],
    keywords: ["sign up", "register", "new account", "join"],
  },
  {
    id: "account-password",
    category: "account",
    q: "I forgot my password.",
    a: "Use “Forgot password?” on the login page. We send a 6-digit code to your email or mobile, valid for 10 minutes, and you choose a new password. For safety, this signs you out on all devices.",
    links: [["Reset your password", "/forgot-password"]],
    keywords: ["reset", "password", "forgot", "cant login", "can't log in"],
    popular: true,
  },
  {
    id: "account-otp",
    category: "account",
    q: "I didn’t receive my one-time code.",
    a: "Codes are valid for 10 minutes and you can request a new one after 60 seconds, up to 5 times an hour. Check the email or number you entered and your spam folder. Only the newest code works.",
    links: [["Log in with a code", "/login"]],
    keywords: ["otp", "code", "sms", "not received", "resend", "verification code"],
  },
  {
    id: "account-locked",
    category: "account",
    q: "My account says it is temporarily locked.",
    a: "After 5 incorrect password attempts, login is paused for 15 minutes to protect your account. You can wait, or log in with a one-time code or reset your password straight away.",
    links: [["Log in with a code", "/login"], ["Reset your password", "/forgot-password"]],
    keywords: ["locked", "too many attempts", "blocked", "suspended"],
  },
  {
    id: "account-verify",
    category: "account",
    q: "How do I verify my email or mobile number?",
    a: "Open My Account and choose “Verify now” next to your email or mobile. We send a code to that address, and entering it marks it verified.",
    links: [["My Account", "/account"]],
    keywords: ["verify", "confirm email", "confirm mobile"],
  },

  // ---- Products & claims ----
  {
    id: "safety-approved",
    category: "products-safety",
    q: "Does “Approved for listing” mean a government approval?",
    a: "No. It refers only to AyurSetu’s internal review of category, label and claims before a product is published. AyurSetu is an independent private business and is not affiliated with the Ministry of AYUSH or any licensing authority.",
    keywords: ["approved", "government", "ministry", "ayush", "official"],
    popular: true,
  },
  {
    id: "safety-review",
    category: "products-safety",
    q: "How are products checked before they appear on the shop?",
    a: "Every listing passes internal review of its category, label and claims, and sellers go through business and document verification. Listings with unsupported treatment claims are held and corrected. Product information is supplied by the seller.",
    links: [["Browse the shop", "/shop"]],
    keywords: ["authentic", "genuine", "verified seller", "quality", "review"],
  },
  {
    id: "safety-advice",
    category: "products-safety",
    q: "Is the product information medical advice?",
    a: "No. Product pages are informational and are not a substitute for advice from a qualified practitioner. Speak to a qualified Ayurvedic practitioner or doctor before starting a new product, especially if you are pregnant, on medication or have a medical condition.",
    keywords: ["medical", "doctor", "dosage", "side effects", "pregnant", "vaidya"],
  },
];

export const POPULAR_FAQS = HELP_FAQS.filter((f) => f.popular);

export const getCategory = (slug: string) => HELP_CATEGORIES.find((c) => c.slug === slug);
export const faqsFor = (slug: string) => HELP_FAQS.filter((f) => f.category === slug);

const STOP_WORDS = new Set(["the", "and", "for", "how", "what", "can", "does", "with", "you", "your", "are", "was", "has", "have", "not", "get", "do", "i", "my", "me", "is", "it", "to", "of", "in", "on", "a", "an", "or", "at", "be", "we", "us"]);

export interface HelpSearchHit {
  faq: HelpFaq;
  score: number;
}

/** Keyword search over questions, answers and extra terms. Questions and keywords outweigh answer text. */
export function searchHelp(query: string, limit = 8): HelpSearchHit[] {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9₹-]+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
  if (tokens.length === 0) return [];

  return HELP_FAQS.map((faq) => {
    const q = faq.q.toLowerCase();
    const a = faq.a.toLowerCase();
    const kw = (faq.keywords || []).join(" ").toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (q.includes(t)) score += 3;
      if (kw.includes(t)) score += 3;
      if (a.includes(t)) score += 1;
    }
    return { faq, score };
  })
    .filter((h) => h.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit);
}
