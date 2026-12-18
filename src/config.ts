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
  { name: 'FPVSPOT', src: '/images/clients/fpvspot.png' },
  { name: 'Fortal', src: '/images/clients/fortal.png' },
  { name: 'Brookmont Logistics', src: '/images/clients/brookmont.png' },
  { name: 'Encro', src: '/images/clients/encro.png' },
  { name: 'MVM', src: '/images/clients/mvm.png' },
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
