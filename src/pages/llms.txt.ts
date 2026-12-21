import type { APIRoute } from 'astro';
import { site as siteInfo, prices, clients, publicSocials, monthlyPlans, monthlyTerm, chatbotAddon } from '../config';
import { t, locales, homePath, formatAmount } from '../i18n';

/**
 * /llms.txt: a plain summary of the business for AI assistants (llmstxt.org).
 * Built from the English copy and the prices in config, so it stays in sync with the page.
 */
export const GET: APIRoute = ({ site }) => {
  const d = t('en');
  const amd = (n: number) => `${formatAmount(n, 'en')} AMD`;
  const url = (path: string) => new URL(path, site).toString();
  const f = d.features;
  const p = d.pricing;
  const tiers = (names: { name: string; features: string[] }[], amounts: number[], suffix = '') =>
    names.map((tier, i) => `- ${tier.name}: ${amd(amounts[i])}${suffix}. ${tier.features.join('; ')}.`);

  const lines = [
    '# Atlantics',
    '',
    `> ${d.meta.description}`,
    '',
    `${d.hero.subtitle} We work in Armenian, Russian and English.`,
    '',
    '## Services',
    '',
    ...(['landing', 'store', 'ai', 'chatbot'] as const).flatMap((id) => [
      `### ${f[id].eyebrow}`,
      '',
      f[id].text,
      '',
      ...f[id].points.map((point) => `- ${point}`),
      '',
    ]),
    '## Pricing',
    '',
    p.subtitle,
    '',
    `### ${p.monthly.title} (default, no upfront payment)`,
    '',
    p.monthly.desc,
    '',
    ...p.monthly.plans.map((plan, i) => {
      const c = monthlyPlans[i];
      return `- ${plan.name}: ${amd(c.price)}${p.perMonth} for ${monthlyTerm} months, then ${amd(c.after)}${p.perMonth} for hosting, care and support. ${plan.features.join('; ')}.`;
    }),
    `- ${p.monthly.addon.title}: +${amd(chatbotAddon)}${p.perMonth}. ${p.monthly.addon.desc}`,
    '',
    p.monthly.note,
    '',
    `### ${p.billing.oneTime}: ${p.tabs.landing}`,
    '',
    ...tiers(p.landingTiers, prices.landing),
    '',
    `### ${p.billing.oneTime}: ${p.tabs.store}`,
    '',
    ...tiers(p.storeTiers, prices.store),
    '',
    `### ${p.maintenance.title}`,
    '',
    p.maintenance.desc,
    '',
    ...tiers(p.maintenance.tiers, prices.maintenance, p.perMonth),
    '',
    `### ${p.ai.title}`,
    '',
    p.ai.desc,
    '',
    `### ${p.bundle.title}`,
    '',
    p.bundle.desc,
    '',
    '## Clients',
    '',
    clients.map((c) => c.name).join(', '),
    '',
    '## Pages',
    '',
    ...locales.map((l) => `- [${t(l).meta.title}](${url(homePath(l))})`),
    '',
    '## Contact',
    '',
    `- Email: ${siteInfo.email}`,
    ...publicSocials.map((s) => `- ${s.name}: ${s.href}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
