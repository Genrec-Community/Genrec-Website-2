import { Arrow } from './Arrow';
import { site } from '@/data/site';

// The three ways to reach the team. The site never shows prices: every product and
// service page ends here, with a meeting or a call.
const options = [
  {
    kicker: '01 / WhatsApp',
    title: 'Book a meeting',
    text: 'Send us a message and we will set up a time that suits you.',
    cta: 'Message on WhatsApp',
    href: site.whatsapp.href,
    external: true,
    primary: true,
  },
  {
    kicker: '02 / Phone',
    title: 'Call us',
    text: 'Talk directly to the people who build it.',
    cta: `Call ${site.phone.label}`,
    href: site.phone.href,
  },
  {
    kicker: '03 / Email',
    title: 'Write to us',
    text: 'A sentence about what you need is enough. We will ask the rest.',
    cta: site.email,
    href: `mailto:${site.email}`,
  },
];

export function ContactOptions() {
  return (
    <ul className="contact-options">
      {options.map((o) => (
        <li key={o.title} className={o.primary ? 'contact-option contact-option--primary' : 'contact-option'} data-reveal="up">
          <a
            href={o.href}
            {...(o.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="contact-option__link"
          >
            <span className="label">{o.kicker}</span>
            <span className="contact-option__title">{o.title}</span>
            <span className="contact-option__text">{o.text}</span>
            <span className="contact-option__cta">
              {o.cta}
              <Arrow />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
