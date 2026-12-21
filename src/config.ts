import type { IconName } from './components/Icon.astro';

/**
 * Site-wide settings. Keys come from environment variables (see .env.example);
 * on Vercel set them under Project → Settings → Environment Variables.
 */
export const site = {
  name: 'Atlantics',
  email: 'contact@atlanticscorp.com',
  /**
   * Web3Forms access key: form submissions are emailed to the address it was created with.
   * Empty → the visitor's email client opens with the message pre-filled.
   */
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '',
  /** Google Analytics 4 measurement ID (G-XXXXXXXXXX). Empty → no analytics loaded. */
  gaId: import.meta.env.PUBLIC_GA_ID ?? '',
};

/**
 * Social links shown in the footer, in this order.
 * TODO: replace each '#' placeholder with the real profile URL.
 */
export const socials: { name: string; icon: IconName; href: string }[] = [
  { name: 'Instagram', icon: 'brand-instagram', href: 'https://www.instagram.com/atlantics.am' },
  { name: 'Facebook', icon: 'brand-facebook', href: '#' },
  { name: 'LinkedIn', icon: 'brand-linkedin', href: 'https://www.linkedin.com/company/atlanticsam' },
  { name: 'Telegram', icon: 'brand-telegram', href: '#' },
  { name: 'WhatsApp', icon: 'brand-whatsapp', href: '' },
];

/** Socials with a real URL: used for search engines and AI (structured data, llms.txt). */
export const publicSocials = socials.filter((s) => s.href.startsWith('http'));

/**
 * Section images. `null` shows the coded service mockup (src/components/visuals/*),
 * which follows the page language. To use a real image instead, put it in
 * /public/images and set e.g. '/images/store.webp'.
 */
export const images: Record<
  'problem' | 'landing' | 'store' | 'ai' | 'chatbot',
  string | null
> = {
  problem: null,
  landing: null,
  store: null,
  ai: null,
  chatbot: null,
};

/**
 * "Trusted by" logos. `src: null` renders a neutral placeholder.
 */
export const clients: { name: string; src: string | null }[] = [
  { name: 'MVM', src: '/images/clients/mvm.png' },
  { name: 'FPVSPOT', src: '/images/clients/fpvspot.png' },
  { name: 'Fortal', src: '/images/clients/fortal.png' },
  { name: 'Brookmont Logistics', src: '/images/clients/brookmont.png' },
  { name: 'Encro', src: '/images/clients/encro.png' },
];

/** Services in page order. Copy lives in src/i18n/*.ts under the same keys. */
export const services = [
  { id: 'landing', icon: 'layout', image: 'landing' },
  { id: 'store', icon: 'shopping-bag', image: 'store' },
  { id: 'ai', icon: 'sparkles', image: 'ai' },
  { id: 'chatbot', icon: 'message-chatbot', image: 'chatbot' },
] as const;
export type ServiceId = (typeof services)[number]['id'];

/** Prices in AMD, matched by position to the tiers in src/i18n/*.ts. */
export const prices = {
  landing: [60000, 120000, 250000],
  store: [250000, 450000, 700000],
  maintenance: [15000, 25000, 40000],
};

/**
 * Monthly plans (the default way to buy): no upfront payment, `price` per month
 * for `monthlyTerm` months, then `after` per month.
 * `setup` + `care` × term is what the same thing costs bought outright; when the
 * monthly total is lower, the card shows the saving.
 * Matched by position to `pricing.monthly.plans` in src/i18n/*.ts.
 */
export const monthlyTerm = 12;
export const monthlyPlans = [
  { price: 10900, after: 5900, setup: prices.landing[0], care: 5900, popular: false },
  { price: 19900, after: 9900, setup: prices.landing[1], care: 9900, popular: true },
  { price: 45000, after: 25000, setup: prices.store[0], care: prices.maintenance[1], popular: false },
];
/** AI chatbot added to any monthly plan, per month. */
export const chatbotAddon = 15000;
