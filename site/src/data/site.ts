export const site = {
  name: 'Solace Productions',
  wordmark: 'SOLACE',
  url: 'https://solaceproduction.com',
  email: 'dani@solaceproduction.com',
  description:
    'Solace is a creative and digital studio: web design and development, photography, video and the growth work that keeps a business’s digital presence moving.',
  founded: 2026,
  // Fill these in once confirmed by the owner; they are published in the structured data only when set.
  telephone: '' as string,
  address: null as null | { streetAddress?: string; addressLocality: string; addressRegion: string; postalCode?: string; addressCountry: string },
  sameAs: [] as string[],
};

export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'Studio', href: '/studio/' },
];

export const serviceGroups = [
  {
    no: '01',
    name: 'Digital',
    items: ['Web Design', 'Web Development', 'Digital Experiences'],
    summary: 'Websites designed around how your customers actually decide, then built to be fast, accessible and easy to run.',
  },
  {
    no: '02',
    name: 'Creative',
    items: ['Creative Direction', 'Photography', 'Videography', 'Visual Content'],
    summary: 'The photos, video and visual direction that make a business look like itself, made for the web from the start.',
  },
  {
    no: '03',
    name: 'Growth',
    items: ['SEO Foundations', 'Website Management', 'Digital Strategy', 'Ongoing Optimization'],
    summary: 'What happens after launch: being found, keeping the site current, and improving it as the business changes.',
  },
];

export const process = [
  { no: '01', name: 'Understand', text: 'Learn the business, the customer and the goal before designing anything.' },
  { no: '02', name: 'Create', text: 'Direction, design, photography and video that fit the brand.' },
  { no: '03', name: 'Build', text: 'A fast, accessible site, engineered to last.' },
  { no: '04', name: 'Grow', text: 'SEO, management and ongoing improvements after launch.' },
];

export const filters = ['Web design/development', 'Photography', 'Video', 'SEO'];
