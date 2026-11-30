import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { BrowserFrame, PhoneFrame } from '@/components/BrowserFrame';
import { ContactOptions } from '@/components/ContactOptions';
import { JsonLd } from '@/components/JsonLd';
import PageReady from '@/components/PageReady';
import { crm } from '@/data/crm';
import { site } from '@/data/site';

const description =
  'GenrecAI CRM: GST billing, collections, expenses, attendance and a full sales CRM in one app for Indian businesses. Fourteen modules, pay only for what you switch on. Book a free demo.';

export const metadata: Metadata = {
  title: 'GenrecAI CRM: GST billing and sales CRM',
  description,
  keywords: ['GST billing software', 'CRM for small business India', 'GST invoice app', 'sales CRM Tamil Nadu', 'billing software Trichy', 'GenrecAI CRM'],
  alternates: { canonical: '/crm' },
  openGraph: {
    type: 'website',
    title: `GenrecAI CRM — ${site.name}`,
    description,
    url: '/crm',
    images: [{ url: '/crm/home.jpg', width: 1600, height: 1000, alt: 'GenrecAI CRM home screen' }],
  },
  twitter: { card: 'summary_large_image', title: `GenrecAI CRM — ${site.name}`, description, images: ['/crm/home.jpg'] },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: crm.name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android, iOS',
  url: `${site.url}/crm`,
  description,
  publisher: { '@type': 'Organization', name: site.name, url: site.url },
};

export default function CrmPage() {
  const total = crm.families.reduce((n, f) => n + f.modules.length, 0);
  return (
    <>
      <section className="work-hero crm-hero" aria-labelledby="crm-title">
        <p className="label work-hero__label">Product / {crm.appHost}</p>
        <div className="crm-hero__grid">
          <div className="crm-hero__copy">
            <h1 id="crm-title" className="crm-hero__title" data-reveal="up" data-intro>
              Your whole business<span className="sr-only">: GenrecAI CRM</span>
              <br />
              {' '}
              in one app<span className="dot">.</span>
            </h1>
            <p className="work-hero__note crm-hero__lede" data-reveal="up" data-intro data-delay="0.15">
              {crm.lede}
            </p>
            <div className="crm-hero__actions" data-reveal="fade" data-intro data-delay="0.25">
              <a className="btn svc-hero__cta" href={crm.whatsapp.href} target="_blank" rel="noopener noreferrer" data-fill>
                <span className="btn__fill" aria-hidden="true" />
                <span>Book a free demo</span>
                <Arrow />
              </a>
              <a className="crm-hero__signin" href={crm.appUrl}>
                Customer sign in
                <Arrow />
              </a>
            </div>
            <p className="crm-hero__price" data-reveal="fade" data-intro data-delay="0.3">
              <span>Or call us:</span> <a href={crm.phone.href}>{crm.phone.number}</a>
            </p>
          </div>
          <div className="crm-hero__media" data-reveal="fade" data-intro data-delay="0.2">
            <BrowserFrame
              src="/crm/home.jpg"
              alt="GenrecAI CRM home screen: today against yesterday, this month against last, and monthly sales charts"
              url={`${crm.appHost}/yourcompany`}
              priority
              sizes="(max-width: 900px) 100vw, 55vw"
            />
            <PhoneFrame src="/crm/m-invoice.jpg" alt="A GST invoice on a phone, ready to share on WhatsApp" className="crm-hero__phone" />
          </div>
        </div>
        <dl className="crm-facts">
          {crm.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="svc-section" aria-labelledby="why-title">
        <div className="section-head">
          <p className="label section-head__label">01 / Why</p>
          <h2 className="section-head__title" id="why-title" data-reveal="up">
            Bills, money, people, sales<span className="dot">.</span>
          </h2>
          <p className="section-head__note">
            Bills in one notebook, payments in another, leads on scraps of paper. GenrecAI CRM puts them in one
            place your whole team can open, wherever they are.
          </p>
        </div>
        <ol className="process-list">
          {crm.reasons.map((d, i) => (
            <li className="process-step" key={d.title} data-reveal="up">
              <span className="process-step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {crm.highlights.map((h, i) => (
        <section className={`crm-feature ${i % 2 ? 'crm-feature--flip' : ''}`} key={h.title} aria-labelledby={`feature-${i}`}>
          <div className="crm-feature__copy">
            <p className="label">
              {String(i + 2).padStart(2, '0')} / {h.kicker}
            </p>
            <h2 id={`feature-${i}`} className="crm-feature__title" data-reveal="up">
              {h.title}
            </h2>
            <p className="crm-feature__text">{h.text}</p>
          </div>
          <div className="crm-feature__media" data-reveal="up">
            <BrowserFrame src={h.shot.src} alt={h.shot.alt} url={`${crm.appHost}/yourcompany`} />
          </div>
        </section>
      ))}

      <section className="svc-section svc-section--dark" aria-labelledby="modules-title">
        <div className="section-head">
          <p className="label section-head__label">05 / Modules</p>
          <h2 className="section-head__title" id="modules-title" data-reveal="up">
            {total} switches<span className="dot">.</span>
          </h2>
          <p className="section-head__note">
            Switch on what you need. Switch a module off and your records wait for you: nothing is deleted.
          </p>
        </div>
        <div className="crm-families">
          {crm.families.map((fam) => (
            <div className="crm-family" key={fam.title}>
              <div className="crm-family__head">
                <h3>{fam.title}</h3>
                <p>{fam.note}</p>
              </div>
              <ul className="crm-switches">
                {fam.modules.map((m) => (
                  <li key={m.name}>
                    <span className="crm-switch" aria-hidden="true" />
                    <span className="crm-switches__name">{m.name}</span>
                    <span className="crm-switches__text">{m.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="svc-section" aria-labelledby="book-title">
        <div className="section-head">
          <p className="label section-head__label">06 / Book a demo</p>
          <h2 className="section-head__title" id="book-title" data-reveal="up">
            See it on your own phone<span className="dot">.</span>
          </h2>
          <p className="section-head__note">
            We show you GenrecAI CRM with your kind of business, answer every question, and send a quote for exactly
            the modules you need.
          </p>
        </div>
        <ContactOptions />
      </section>

      <section className="svc-section svc-section--dark" aria-labelledby="start-title">
        <div className="section-head">
          <p className="label section-head__label">07 / Getting started</p>
          <h2 className="section-head__title" id="start-title" data-reveal="up">
            Billing this week<span className="dot">.</span>
          </h2>
          <p className="section-head__note">No servers to buy and nothing to install. We do the setup; your team signs in.</p>
        </div>
        <ol className="svc-steps">
          {crm.steps.map((st, i) => (
            <li key={st.title} data-reveal="up" data-delay={String(i * 0.06)}>
              <span className="svc-steps__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
        <div className="crm-phones" aria-hidden="true">
          {['m-home', 'm-pipeline', 'm-collections'].map((m) => (
            <div className="crm-phones__item" key={m}>
              <Image src={`/crm/${m}.jpg`} alt="" width={540} height={1099} sizes="(max-width: 900px) 30vw, 16vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="svc-section" aria-labelledby="faq-title">
        <div className="section-head">
          <p className="label section-head__label">08 / Questions</p>
          <h2 className="section-head__title" id="faq-title" data-reveal="up">
            Questions<span className="dot">.</span>
          </h2>
        </div>
        <div className="svc-faq">
          {crm.faqs.map((f) => (
            <details key={f.q}>
              <summary>
                <h3>{f.q}</h3>
                <span className="svc-faq__mark" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="work-end">
        <p className="label">Next</p>
        <p className="work-end__line">
          Ready when you are.{' '}
          <a href={crm.phone.href}>Call {crm.phone.number}</a>
        </p>
        <Link href="/services/custom-crm" className="text-link arrow-link">
          Need it custom?
          <Arrow />
        </Link>
      </section>
      <JsonLd data={schema} />
      <PageReady />
    </>
  );
}
