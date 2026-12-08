// Services page content and pricing (supplied by the user — don't change prices or wording without asking).
// `id` is also used by the contact form: /contact/?service=<id> ticks that option.

// Launch offer: the regular prices ($500 setup / $150 a month) apply once the first 10 clients have signed.
export const launch = { label: 'Launch pricing', limit: 'First 10 clients', note: 'Launch pricing for our first 10 clients. Regular pricing applies after that.' };

export const website = {
  id: 'website',
  name: 'Website Design & Development',
  price: { lead: 'Setup', amount: '$0', was: '$500' },
  lede: 'Custom websites designed and developed specifically for your business.',
  body: [
    'We don’t believe a professional website needs to cost thousands of dollars just to look modern. By combining an efficient development process, modern technology, AI and human creative direction, we’re able to create high-quality digital experiences without the traditional agency overhead.',
    'Every website is designed around the business behind it — not pulled from a one-size-fits-all template.',
  ],
  includesLabel: 'Website projects can include',
  includes: [
    'Custom website design',
    'Website development',
    'Mobile and responsive optimization',
    'Contact and inquiry forms',
    'Google Maps and social integration',
    'Basic on-page SEO',
    'Search engine setup',
    'Performance optimization',
    'Domain and launch setup',
    'SSL / security setup',
  ],
  note: 'Final scope depends on the needs of the project.',
};

export const management = {
  id: 'management',
  name: 'Website Management',
  price: { amount: '$100', per: '/month', was: '$150' },
  lede: 'Launching the website isn’t where our relationship has to end.',
  body: 'Solace can continue managing the website after launch so business owners don’t have to worry about hosting, maintenance, technical issues or every small change that comes up.',
  includesLabel: 'Website management includes',
  includes: [
    'Website hosting',
    'SSL and security',
    'Website maintenance',
    'Backups',
    'Technical support',
    'Performance monitoring',
    'Minor content changes',
    'Photo replacements',
    'Hours updates',
    'Price updates',
    'Service / menu updates',
    'Small text changes',
    'General website upkeep',
  ],
  motto: 'You run the business. We take care of the website.',
  note: 'For larger redesigns, new pages, major functionality or significant additions outside normal maintenance, we’ll provide a separate quote before beginning the work.',
};

export const addOns = [
  {
    id: 'photography',
    name: 'Photography',
    text: 'Professional photography created specifically for your business and digital presence.',
    label: 'Potential projects include',
    items: ['Business / location', 'Interior', 'Product', 'Food', 'Team / staff', 'Lifestyle imagery', 'Website photography', 'Social / content'],
    price: 'Custom quote based on project',
  },
  {
    id: 'videography',
    name: 'Videography',
    text: 'Video content designed to bring more movement, personality and atmosphere into your digital presence.',
    label: 'Potential projects include',
    items: ['Website hero videos', 'Business / location videos', 'Short-form promo content', 'Product / service videos', 'Social media content', 'Cinematic brand footage'],
    price: 'Custom quote based on project',
  },
  {
    id: 'marketing',
    name: 'Marketing / Branding',
    text: 'Brand and marketing support that helps your business look consistent, professional and easy to remember.',
    label: 'Depending on the business, this may include',
    items: ['Logo and brand identity', 'Brand colors and typography', 'Brand guidelines', 'Printed materials', 'Promotional graphics', 'Launch campaigns', 'Marketing strategy', 'Social and ad creative'],
    price: 'Custom quote based on project',
  },
  {
    id: 'social',
    name: 'Social Media Management',
    text: 'Ongoing social media for businesses that want a consistent, professional presence without managing it themselves.',
    label: 'Depending on the business, this may include',
    items: ['Content planning', 'Post design', 'Short-form video content', 'Caption writing', 'Scheduling and posting', 'Community engagement', 'Profile setup and optimization', 'Performance reporting'],
    price: 'Custom quote based on project',
  },
];

export const seo = {
  id: 'seo',
  name: 'SEO & Digital Growth',
  lede: 'Every Solace website should launch with a strong technical foundation for search.',
  included: 'Basic SEO setup is included with the website.',
  body: 'Businesses that want more ongoing search optimization can add additional SEO services separately.',
  label: 'Potential ongoing work can include',
  items: ['Search performance monitoring', 'Keyword research', 'Content optimization', 'Local search optimization', 'Technical SEO improvements', 'Search Console monitoring', 'Continued page optimization'],
  price: 'Custom quote based on goals and scope',
};

export const pricing = [
  { id: 'website', name: 'Website Design & Development', price: 'Setup $0', was: '$500' },
  { id: 'management', name: 'Website Management', price: '$100/month', was: '$150/month' },
  { id: 'photography', name: 'Photography', price: 'Custom quote' },
  { id: 'videography', name: 'Videography', price: 'Custom quote' },
  { id: 'marketing', name: 'Marketing / Branding', price: 'Custom quote' },
  { id: 'seo', name: 'Advanced SEO & Optimization', price: 'Custom quote' },
  { id: 'social', name: 'Social Media Management', price: 'Custom quote' },
];

// Options on the contact form
export const formOptions = [
  { id: 'website', label: 'Website' },
  { id: 'management', label: 'Website management' },
  { id: 'photography', label: 'Photography' },
  { id: 'videography', label: 'Videography' },
  { id: 'marketing', label: 'Marketing / branding' },
  { id: 'seo', label: 'SEO' },
  { id: 'social', label: 'Social media management' },
  { id: 'other', label: 'Other' },
  { id: 'unsure', label: 'Not sure yet' },
];
