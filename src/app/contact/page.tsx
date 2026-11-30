import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { ContactOptions } from '@/components/ContactOptions';
import PageReady from '@/components/PageReady';
import { site } from '@/data/site';

const description =
  'Book a meeting with GenrecAI. WhatsApp, call or email the team behind GenrecAI CRM, Tabble and LuminaIQ. Tiruchirappalli, Tamil Nadu.';

export const metadata: Metadata = {
  title: 'Book a meeting',
  description,
  alternates: { canonical: '/contact' },
  openGraph: {
    type: 'website',
    title: `Book a meeting — ${site.name}`,
    description,
    url: '/contact',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Book a meeting with GenrecAI' }],
  },
  twitter: { card: 'summary_large_image', title: `Book a meeting — ${site.name}`, description, images: ['/og.png'] },
};

const steps = [
  { title: 'You tell us', text: 'What you sell, how your team works and what is getting in the way.' },
  { title: 'We show you', text: 'A live demo or a sketch of the build, on your own phone or screen.' },
  { title: 'You get a quote', text: 'In writing, for exactly what you need, before anything starts.' },
];

export default function ContactPage() {
  return (
    <>
      <section className="work-hero svc-hero" aria-labelledby="contact-title">
        <p className="label work-hero__label">Contact / {site.location}</p>
        <div className="work-hero__grid">
          <h1 id="contact-title" data-reveal="up" data-intro>
            Book a
            <br />
            {' '}
            meeting<span className="dot">.</span>
          </h1>
          <div className="work-hero__side">
            <p className="work-hero__note" data-reveal="up" data-intro data-delay="0.15">
              A short meeting with the people who build it. Bring the problem; we bring a demo and honest answers.
            </p>
          </div>
        </div>
      </section>

      <section className="svc-section" aria-label="Ways to reach us">
        <ContactOptions />
      </section>

      <section className="svc-section svc-section--dark" aria-labelledby="meeting-title">
        <div className="section-head">
          <p className="label section-head__label">What happens next</p>
          <h2 className="section-head__title" id="meeting-title" data-reveal="up">
            One meeting<span className="dot">.</span>
          </h2>
          <p className="section-head__note">No forms, no sales script. A conversation, then a written quote.</p>
        </div>
        <ol className="svc-steps svc-steps--three">
          {steps.map((st, i) => (
            <li key={st.title} data-reveal="up" data-delay={String(i * 0.06)}>
              <span className="svc-steps__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="work-end">
        <p className="label">Meanwhile</p>
        <p className="work-end__line">
          See what we have built. <Link href="/work">Our work</Link>
        </p>
        <Link href="/crm" className="text-link arrow-link">
          GenrecAI CRM
          <Arrow />
        </Link>
      </section>
      <PageReady />
    </>
  );
}
