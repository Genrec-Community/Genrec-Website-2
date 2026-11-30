import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import PageReady from '@/components/PageReady';
import { crm } from '@/data/crm';
import { services, site } from '@/data/site';

const description =
  'GenrecAI pricing: GenrecAI CRM from ₹20,000, all 14 modules for ₹60,000–65,000, and per-module prices. Websites, software and AI work are quoted per project.';

export const metadata: Metadata = {
  title: 'Pricing',
  description,
  alternates: { canonical: '/pricing' },
  openGraph: {
    type: 'website',
    title: `Pricing — ${site.name}`,
    description,
    url: '/pricing',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'GenrecAI pricing' }],
  },
  twitter: { card: 'summary_large_image', title: `Pricing — ${site.name}`, description, images: ['/og.png'] },
};

// Typical timelines come from each service's own FAQ answers.
const studio = [
  { slug: 'websites', time: '2 to 4 weeks' },
  { slug: 'software-development', time: 'A working link in week one' },
  { slug: 'ai-workflows', time: 'Prototype in 1 to 2 weeks' },
  { slug: 'ai-agents', time: 'One job, benchmarked before launch' },
  { slug: 'custom-crm', time: 'Built on GenrecAI CRM or from scratch' },
];

export default function PricingPage() {
  return (
    <>
      <section className="work-hero svc-hero" aria-labelledby="pricing-title">
        <p className="label work-hero__label">Pricing / INR</p>
        <div className="work-hero__grid">
          <h1 id="pricing-title" data-reveal="up" data-intro>
            Clear
            <br />
            {' '}
            prices<span className="dot">.</span>
          </h1>
          <div className="work-hero__side">
            <p className="work-hero__note" data-reveal="up" data-intro data-delay="0.15">
              Our product has a price list. Studio work is quoted per project, after one call, in writing, before
              anything starts.
            </p>
          </div>
        </div>
      </section>

      <section className="svc-section" aria-labelledby="crm-price-title">
        <div className="section-head">
          <p className="label section-head__label">01 / GenrecAI CRM</p>
          <h2 className="section-head__title" id="crm-price-title" data-reveal="up">
            GenrecAI CRM<span className="dot">.</span>
          </h2>
          <p className="section-head__note">
            GST billing, money, people and sales in one app. <Link href="/crm" className="inline-link">What it does</Link>
          </p>
        </div>

        <div className="price-plans">
          {crm.pricing.plans.map((p) => (
            <div className={`price-plan ${p.featured ? 'price-plan--featured' : ''}`} key={p.name} data-reveal="up">
              <p className="label">{p.name}</p>
              <h3>{p.label}</h3>
              <p className="price-plan__price">{p.price}</p>
              <p className="price-plan__note">{p.note}</p>
            </div>
          ))}
          <div className="price-plan price-plan--monthly" data-reveal="up">
            <p className="label">Monthly plan</p>
            <h3>Lower upfront</h3>
            <p className="price-plan__price">{crm.pricing.monthly.upfront}</p>
            <p className="price-plan__note">{crm.pricing.monthly.amc}</p>
          </div>
        </div>

        <div className="price-table">
          <p className="label">Module prices</p>
          <table>
            <caption className="sr-only">GenrecAI CRM module prices in Indian rupees</caption>
            <tbody>
              {crm.pricing.modules.map((m) => (
                <tr key={m.name}>
                  <th scope="row">{m.name}</th>
                  <td>{m.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="price-table__small">{crm.pricing.small}</p>
          <a className="btn svc-hero__cta" href={crm.whatsapp.href} target="_blank" rel="noopener noreferrer" data-fill>
            <span className="btn__fill" aria-hidden="true" />
            <span>Get your quote on WhatsApp</span>
            <Arrow />
          </a>
        </div>
      </section>

      <section className="svc-section svc-section--dark" aria-labelledby="studio-price-title">
        <div className="section-head">
          <p className="label section-head__label">02 / Studio work</p>
          <h2 className="section-head__title" id="studio-price-title" data-reveal="up">
            Quoted per project<span className="dot">.</span>
          </h2>
          <p className="section-head__note">
            One call to understand the problem, then a fixed scope and price in writing. You own the code.
          </p>
        </div>
        <ul className="svc-index svc-index--small price-studio">
          {studio.map(({ slug, time }) => {
            const s = services.find((x) => x.slug === slug);
            if (!s) return null;
            return (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="svc-row">
                  <span className="svc-row__num">Quote</span>
                  <span className="svc-row__title">{s.short}</span>
                  <span className="svc-row__text">{time}</span>
                  <span className="svc-row__arrow">
                    <Arrow />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="work-end">
        <p className="label">Next</p>
        <p className="work-end__line">
          Prefer a call? <a href={crm.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp {crm.whatsapp.number}</a> or{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <Link href="/crm" className="text-link arrow-link">
          See GenrecAI CRM
          <Arrow />
        </Link>
      </section>
      <PageReady />
    </>
  );
}
