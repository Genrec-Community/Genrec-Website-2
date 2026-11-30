// GenrecAI CRM: the product GenrecAI sells off the shelf. Copy and prices follow the
// November 2026 brochure. The app itself runs at crm.genrecai.com.

export const crm = {
  name: 'GenrecAI CRM',
  appUrl: 'https://crm.genrecai.com',
  appHost: 'crm.genrecai.com',
  tagline: 'Your whole business. One app.',
  lede:
    'GST invoices, payments, expenses, staff attendance and sales follow-ups, on your phone and your computer. Built in Trichy for businesses across Tamil Nadu.',
  whatsapp: {
    number: '+91 99403 64142',
    href: 'https://wa.me/919940364142?text=' + encodeURIComponent('Hi GenrecAI, I would like a demo of GenrecAI CRM.'),
  },
  facts: [
    { value: '14', label: 'modules, each a switch' },
    { value: '3', label: 'roles: owner, manager, staff' },
    { value: '1', label: 'app for billing, money, people and sales' },
  ],
  reasons: [
    { title: 'Phone and computer', text: 'The same app at the counter, in the office or at the godown. Nothing to install.' },
    { title: 'Open it anywhere', text: 'Check today’s sales from home or a site visit. Your team signs in at your company’s own link.' },
    { title: 'Up and running fast', text: 'We set up your company, GST details and logins. No servers to buy, no software to maintain.' },
    { title: 'Made your way', text: 'Your name, logo and colour on every screen and invoice. Switch modules on or off as you grow.' },
    { title: 'Pay for what you use', text: 'Fourteen modules, each one a switch. Start small and add more later.' },
    { title: 'Local support', text: 'A team in Trichy you can call or WhatsApp. We help your staff start, and stay after.' },
  ],
  families: [
    {
      title: 'Business',
      note: 'Billing, money and people. Enough to run a shop, an office or a small factory.',
      modules: [
        { name: 'Billing & GST invoices', text: 'New sale, invoices, print, PDF, WhatsApp' },
        { name: 'GST reports & exports', text: 'GST summary and GSTR-1 tables' },
        { name: 'Expenses', text: 'By category, with input GST' },
        { name: 'Team & logins', text: 'Add people, set roles, reset passwords' },
        { name: 'Attendance', text: 'Daily marking, monthly summary' },
        { name: 'Payments & collections', text: 'Advances, dues, payment history' },
        { name: 'Sales insights & charts', text: 'Today vs yesterday, month vs month' },
        { name: 'Backups & Excel export', text: 'Weekly backup, download everything' },
        { name: 'Universal search', text: 'One search box across everything' },
      ],
    },
    {
      title: 'Sales CRM',
      note: 'For businesses that chase orders: contractors, distributors, agencies and sales teams.',
      modules: [
        { name: 'Contacts, companies & leads', text: 'Timeline, tasks, imports, web form' },
        { name: 'Sales pipeline', text: 'Deal board, quotes, follow-ups' },
        { name: 'Cold calling', text: 'Call lists, calling screen, scripts' },
        { name: 'Email & automation', text: 'Templates and sequences from your mailbox' },
        { name: 'Sales reports', text: 'Forecast, win reasons, rep results' },
      ],
    },
  ],
  highlights: [
    {
      kicker: 'Billing and GST',
      title: 'Bill in seconds. GST done for you.',
      text: 'CGST and SGST in your state, IGST outside it, picked from the customer’s state. HSN on every line, invoice numbers per financial year, and a PDF you can share on WhatsApp.',
      shot: { src: '/crm/invoice.jpg', alt: 'A GST tax invoice in GenrecAI CRM with CGST and SGST lines', w: 1600, h: 1115 },
    },
    {
      kicker: 'Money',
      title: 'See who owes you. Get paid sooner.',
      text: 'Part-payments and advances are fine. A customer-wise dues list shows who owes what and for how long, and anything over 30 days shows in red.',
      shot: { src: '/crm/collections.jpg', alt: 'The collections screen with a customer-wise dues list', w: 1600, h: 1008 },
    },
    {
      kicker: 'Sales',
      title: 'Find and win the next sale.',
      text: 'Deals on a board from Lead to Won. Send a quote the customer accepts online, then win the deal and press Create invoice: the sale opens already filled in.',
      shot: { src: '/crm/pipeline.jpg', alt: 'The sales pipeline board with deals from Lead to Won', w: 1600, h: 1000 },
    },
  ],
  steps: [
    { title: 'Tell us what you need', text: 'Which modules, and how many people will sign in.' },
    { title: 'We set it up', text: 'Your company, GST details, logo and staff logins.' },
    { title: 'Your team signs in', text: 'On phone or computer, and we show them how.' },
    { title: 'We stay with you', text: 'Questions and changes over call or WhatsApp.' },
  ],
  pricing: {
    plans: [
      {
        name: 'Starter',
        label: 'GST billing',
        price: '₹20,000',
        note: 'Starting price. GST invoices, reports, payments and expenses, then add modules as you grow.',
      },
      {
        name: 'Full package',
        label: 'All 14 modules',
        price: '₹60,000–65,000',
        note: 'Billing and GST, money, team and the full sales CRM, in your brand.',
        featured: true,
      },
    ],
    modules: [
      { name: 'Billing & GST invoices', price: '₹12,000' },
      { name: 'GST reports & exports', price: '₹3,000' },
      { name: 'Expenses', price: '₹2,000' },
      { name: 'Team & logins + Attendance', price: '₹10,000' },
      { name: 'Other modules', price: 'On request' },
    ],
    monthly: { upfront: '₹5,000 upfront', amc: '+ ₹2,500 AMC / year' },
    small:
      'Your final price depends on the modules you switch on and how many people will sign in. Tell us what you need and we will send a quote for exactly that.',
  },
  faqs: [
    { q: 'Do I need to install anything?', a: 'No. It opens in the browser on any phone or computer. Your team signs in at your company’s own link.' },
    { q: 'Is it GST compliant?', a: 'Invoices carry HSN/SAC, GST rate and a tax summary, numbered per financial year. GSTR-1 style tables export to Excel for your accountant.' },
    { q: 'Can I start small?', a: 'Yes. Most businesses start with billing and add sales modules later. Switching a module off never deletes its records.' },
    { q: 'Who owns the data?', a: 'You do. It is locked to your company, backed up every week and downloadable in Excel any day.' },
    { q: 'What if my process is different?', a: 'Then we build around it. GenrecAI CRM is also the base for our custom CRM service.' },
  ],
};

export const crmMinPrice = crm.pricing.plans[0].price;
