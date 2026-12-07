import type { ImageMetadata } from 'astro';
import k1D1 from '../assets/work/kitchen-121/desktop-1.jpg';
import k1D2 from '../assets/work/kitchen-121/desktop-2.jpg';
import k1D3 from '../assets/work/kitchen-121/desktop-3.jpg';
import k1D4 from '../assets/work/kitchen-121/desktop-4.jpg';
import k1D5 from '../assets/work/kitchen-121/desktop-5.jpg';
import k1D6 from '../assets/work/kitchen-121/desktop-6.jpg';
import k1D7 from '../assets/work/kitchen-121/desktop-7.jpg';
import k1M1 from '../assets/work/kitchen-121/mobile-1.jpg';
import k1M2 from '../assets/work/kitchen-121/mobile-2.jpg';
import k1M3 from '../assets/work/kitchen-121/mobile-3.jpg';
import k1M4 from '../assets/work/kitchen-121/mobile-4.jpg';
import k1M5 from '../assets/work/kitchen-121/mobile-5.jpg';
import k1M6 from '../assets/work/kitchen-121/mobile-6.jpg';
import nxD1 from '../assets/work/nail-xpress/desktop-1.jpg';
import nxD2 from '../assets/work/nail-xpress/desktop-2.jpg';
import nxD3 from '../assets/work/nail-xpress/desktop-3.jpg';
import nxD4 from '../assets/work/nail-xpress/desktop-4.jpg';
import nxD5 from '../assets/work/nail-xpress/desktop-5.jpg';
import nxD6 from '../assets/work/nail-xpress/desktop-6.jpg';
import nxD7 from '../assets/work/nail-xpress/desktop-7.jpg';
import nxM1 from '../assets/work/nail-xpress/mobile-1.jpg';
import nxM2 from '../assets/work/nail-xpress/mobile-2.jpg';
import nxM3 from '../assets/work/nail-xpress/mobile-3.jpg';
import nxM4 from '../assets/work/nail-xpress/mobile-4.jpg';
import nxM5 from '../assets/work/nail-xpress/mobile-5.jpg';
import gbD1 from '../assets/work/guerrero-boxing-gym/desktop-1.jpg';
import gbD2 from '../assets/work/guerrero-boxing-gym/desktop-2.jpg';
import gbD3 from '../assets/work/guerrero-boxing-gym/desktop-3.jpg';
import gbD4 from '../assets/work/guerrero-boxing-gym/desktop-4.jpg';
import gbD5 from '../assets/work/guerrero-boxing-gym/desktop-5.jpg';
import gbD6 from '../assets/work/guerrero-boxing-gym/desktop-6.jpg';
import gbM1 from '../assets/work/guerrero-boxing-gym/mobile-1.jpg';
import gbM2 from '../assets/work/guerrero-boxing-gym/mobile-2.jpg';
import gbM3 from '../assets/work/guerrero-boxing-gym/mobile-3.jpg';
import gbM4 from '../assets/work/guerrero-boxing-gym/mobile-4.jpg';
import gbM5 from '../assets/work/guerrero-boxing-gym/mobile-5.jpg';
import k1Cover from '../assets/work/kitchen-121/cover.jpg';
import nxCover from '../assets/work/nail-xpress/cover.jpg';
import gbCover from '../assets/work/guerrero-boxing-gym/cover.jpg';

// Only confirmed facts go here. Leave a field out (undefined) until it is confirmed;
// pages only render sections that have content.
export interface Shot { src: ImageMetadata; alt: string; caption: string }
export interface Project {
  slug: string;
  client: string;
  industry: string;
  location?: string;
  website?: string;
  year?: number;
  services?: string[]; // must match `filters` labels to be filterable
  summary?: string; // meta description
  headline?: string; // short line shown under the title
  deliverables?: string[]; // shown in the facts row (services is used for filters and tags)
  stats?: { value: string; label: string }[];
  palette?: { name: string; hex: string }[];
  typography?: { name: string; role: string; sample: string; family: string; weight?: number; italic?: boolean; upper?: boolean; tracking?: string }[]; // fonts as used on the client's site
  features?: string[]; // what the site does, read from the live site (the user confirms)
  pages?: string[];
  challenge?: string;
  strategy?: string;
  design?: string;
  development?: string;
  content?: string;
  results?: string;
  cover?: Shot;
  details?: Shot[];
  phones?: Shot[];
  tone: 'a' | 'b' | 'c'; // placeholder tone when an image is missing
  draft?: boolean; // true = kept out of the built site until the user approves it
}

const allProjects: Project[] = [
  {
    slug: 'kitchen-121',
    client: 'Kitchen 121',
    industry: 'Restaurant',
    website: 'https://kitchen121.com/',
    services: ['Web design/development', 'Photography'],
    typography: [
      { name: 'DM Serif Display', role: 'Headings', family: "'Client DM Serif Display', Georgia, serif", sample: 'Signature dishes' },
      { name: 'Barlow Condensed', role: 'Labels, prices and buttons', family: "'Client Barlow Condensed', sans-serif", weight: 700, upper: true, tracking: '.05em', sample: 'Order Duluth now' },
      { name: 'Barlow', role: 'Body text', family: "'Client Barlow', sans-serif", weight: 400, sample: 'House-crafted 1.5 lb chicken breast.' },
    ],
    features: [
      'Duluth and Hamilton Mill kitchen switch on the menu',
      'An Order button for each kitchen, with online ordering',
      'Menu with food photos, prices and spicy markers',
      'Catering platters with prices',
      'Locations page with hours, phone and directions',
      'Phone menu with order buttons',
      'Links to the delivery apps',
    ],
    pages: ['Home', 'Menu', 'Catering', 'Locations'],
    summary: 'Website design and development, with photography, for Kitchen 121, a restaurant.',
    deliverables: ['Web design', 'Web development'],
    challenge: 'Kitchen121 needed a modern website that better represented the restaurant and made it easy for customers to explore the brand online.',
    strategy: 'Solace designed and developed a custom website with a clean, food-focused layout, responsive mobile experience, and clear navigation built around the restaurant’s identity.',
    results: 'The finished site was launched on Kitchen121’s existing domain and hosting, giving the business a polished digital presence that can continue evolving alongside the brand.',
    // Colours taken from the live site's own stylesheet (kitchen121.com)
    palette: [
      { name: 'Kitchen green', hex: '#0F6636' },
      { name: 'Leaf', hex: '#58C98A' },
      { name: 'Gold', hex: '#C9A23F' },
      { name: 'Cream', hex: '#F6F1E8' },
      { name: 'Charcoal', hex: '#242424' },
    ],
    cover: { src: k1Cover, alt: 'Kitchen 121 homepage: a full-width photo of fried chicken, sushi rolls and a bowl on wooden trays, with the headline “Fresh Begins Here!” and Order Now and See the Menu links.', caption: 'Homepage, desktop' },
    details: [
      { src: k1D1, alt: 'Kitchen 121 homepage “Signature dishes” section with three photo cards: 121 Signature Chicken, 121 Rolls, and Bowls & Salads.', caption: 'Signature dishes' },
      { src: k1D2, alt: 'Kitchen 121 menu page with a food photo header, a Duluth and Hamilton Mill kitchen switch, and an Order Duluth Now button.', caption: 'Menu: choose a kitchen and order' },
      { src: k1D3, alt: 'Kitchen 121 menu page with Hamilton Mill selected, showing that kitchen’s address and an Order Hamilton Mill Now button.', caption: 'Menu: Hamilton Mill selected' },
      { src: k1D4, alt: 'Kitchen 121 menu section for 121 Signature Chicken with four dish photos and a priced list.', caption: 'Menu: signature chicken' },
      { src: k1D5, alt: 'Kitchen 121 menu section for 121 Special Roll with a large sushi photo and a priced list of rolls.', caption: 'Menu: special rolls' },
      { src: k1D6, alt: 'Kitchen 121 catering page with chicken and roll platters, their descriptions and prices.', caption: 'Catering platters' },
      { src: k1D7, alt: 'Kitchen 121 locations page for the Duluth kitchen with a storefront photo, address, hours, phone, and Order, Menu and Directions links.', caption: 'Locations with order buttons' },
    ],
    phones: [
      { src: k1M1, alt: 'Kitchen 121 homepage on a phone with the headline “Fresh Begins Here!” and Order Now and See the Menu buttons.', caption: 'Homepage' },
      { src: k1M2, alt: 'Kitchen 121 phone menu open, listing Home, Menu, Catering and Locations, with Order Duluth and Order Hamilton Mill buttons.', caption: 'Menu with order buttons' },
      { src: k1M3, alt: 'Kitchen 121 menu page on a phone with the Duluth and Hamilton Mill kitchen switch.', caption: 'Menu: choose a kitchen' },
      { src: k1M4, alt: 'Kitchen 121 signature chicken menu on a phone, with dish photos and prices.', caption: 'Menu: signature chicken' },
      { src: k1M5, alt: 'Kitchen 121 Duluth location on a phone with a storefront photo, address, hours and phone number.', caption: 'Locations' },
      { src: k1M6, alt: 'Kitchen 121 catering page on a phone with the party platter photo and price list.', caption: 'Catering' },
    ],
    tone: 'c',
  },
  {
    slug: 'nail-xpress',
    client: 'Nail Xpress',
    industry: 'Nail salon',
    location: 'Marietta, Georgia',
    website: 'https://xpressnailssalon.com/',
    services: ['Web design/development'],
    typography: [
      { name: 'Inter Extra Light', role: 'Headings', family: "'Client Inter', sans-serif", weight: 200, sample: 'Services & Pricing' },
      { name: 'Instrument Serif Italic', role: 'Small introductions and accents', family: "'Client Instrument Serif', Georgia, serif", italic: true, sample: 'Our philosophy' },
      { name: 'Inter Light', role: 'Body text, navigation and buttons', family: "'Client Inter', sans-serif", weight: 300, sample: 'A closer look at our nail work and the studio itself.' },
    ],
    features: [
      'Services and pricing with category tabs: manicures, pedicures, acrylic, polish changes, waxing and kids',
      'Book Appointment buttons through the site',
      'Gallery of nail work and the studio',
      'Guest reviews and an Instagram strip on the homepage',
      'Contact page with hours, phone, address and social links',
      'Phone menu',
    ],
    pages: ['Home', 'Services', 'Gallery', 'Contact'],
    summary: 'Website design and development for Nail Xpress, a nail salon in Marietta, Georgia.',
    // Colours taken from the live site's own stylesheet (xpressnailssalon.com)
    palette: [
      { name: 'Warm white', hex: '#FAF8F4' },
      { name: 'Cream', hex: '#F4EDE2' },
      { name: 'Taupe', hex: '#A89179' },
      { name: 'Brown', hex: '#5C4632' },
      { name: 'Charcoal', hex: '#26211C' },
    ],
    cover: { src: nxCover, alt: 'Nail Xpress homepage: a soft, blush-toned hero photo of a manicured hand beside the words Nail Xpress and a Book Appointment button.', caption: 'Homepage, desktop' },
    details: [
      { src: nxD1, alt: 'Nail Xpress philosophy section with a photo of a manicure in progress and the heading “Care, considered down to the last detail.”', caption: 'Philosophy section' },
      { src: nxD2, alt: 'Nail Xpress homepage section “A few favorites to begin with” with three nail photos.', caption: 'Featured services' },
      { src: nxD3, alt: 'Nail Xpress Services & Pricing page with category tabs and a manicure price list.', caption: 'Services and pricing' },
      { src: nxD4, alt: 'Nail Xpress Services & Pricing page with the Pedicures tab selected, showing pedicure descriptions and prices.', caption: 'Pricing: pedicures tab' },
      { src: nxD5, alt: 'Nail Xpress gallery page headed “A studio built to be photographed.” with nail photos.', caption: 'Gallery page' },
      { src: nxD6, alt: 'Nail Xpress dark homepage section “The studio, in a few frames.” with salon interior photos.', caption: 'Studio gallery' },
      { src: nxD7, alt: 'Nail Xpress contact page headed “Let’s find you a time.” with hours, phone, address and social links.', caption: 'Contact page' },
    ],
    phones: [
      { src: nxM1, alt: 'Nail Xpress homepage on a phone with a manicured hand, the name Nail Xpress and a Book Appointment button.', caption: 'Homepage' },
      { src: nxM2, alt: 'Nail Xpress philosophy section on a phone with its text and three numbers.', caption: 'Philosophy section' },
      { src: nxM3, alt: 'Nail Xpress Services & Pricing page on a phone with category tabs and prices.', caption: 'Services and pricing' },
      { src: nxM4, alt: 'Nail Xpress gallery page on a phone with nail photos.', caption: 'Gallery' },
      { src: nxM5, alt: 'Nail Xpress contact page on a phone with hours, phone, address and social links.', caption: 'Contact' },
    ],
    tone: 'b',
  },
  {
    slug: 'guerrero-boxing-gym',
    client: 'Guerrero Boxing Gym',
    industry: 'Boxing gym',
    location: 'Norcross, Georgia',
    website: 'https://guerreroboxinggym.com/',
    services: ['Web design/development', 'Photography', 'Video'],
    deliverables: ['Strategy', 'Copywriting', 'Web design', 'Development', 'Photography', 'Videography'],
    typography: [
      { name: 'Anton', role: 'Headings', family: "'Client Anton', Impact, sans-serif", upper: true, tracking: '.02em', sample: 'Train like a warrior' },
      { name: 'Oswald', role: 'Labels, navigation and buttons', family: "'Client Oswald', Impact, sans-serif", weight: 500, upper: true, tracking: '.12em', sample: 'Explore training' },
      { name: 'Inter', role: 'Body text', family: "'Client Inter', sans-serif", weight: 400, sample: 'Questions about training or membership?' },
    ],
    features: [
      'English and Spanish language switch',
      'Training schedule with class times and gym hours',
      'Who we train: youth, adults, beginners and competitors',
      'Coach profile with credentials',
      'Photo gallery of the gym',
      'Contact page with hours, phone, email and directions',
      'Explore Training and Join the Gym buttons',
      'Phone menu',
    ],
    pages: ['Home', 'Our Story', 'Training', 'Contact'],
    summary: 'Website design and development for Guerrero Boxing Gym, a family-owned boxing gym in Norcross, Georgia.',
    headline: 'A digital home built with the heart of a warrior.',
    stats: [
      { value: '2011', label: 'Serving Norcross since' },
      { value: '4', label: 'Pages: story, training, schedule, contact' },
      { value: '10+', label: 'Ages welcome, beginner to competitor' },
    ],
    challenge: 'A professional website that keeps the feel of a neighborhood gym and its Mexican heritage, not a generic fitness template.',
    strategy: 'Built on Guerrero’s own logo, with custom photography and a cinematic homepage video of Coach Lucio and the athletes.',
    results: 'A personal, local online presence that shows the coaching and community as the gym’s strength.',
    palette: [
      { name: 'Black', hex: '#0b0b0b' },
      { name: 'Warm ivory', hex: '#f5f1e8' },
      { name: 'Oxblood red', hex: '#981b1e' },
      { name: 'Mexican green', hex: '#0f7833' },
      { name: 'Silver', hex: '#d9dddf' },
    ],
    cover: { src: gbCover, alt: 'Guerrero Boxing Gym website section titled “A local gym with a fighter’s heart” with three photo cards: Built in Norcross, Every level, In your corner.', caption: 'About section, desktop' },
    details: [
      { src: gbD1, alt: 'Guerrero Boxing Gym homepage hero on black with the headline “Train like a warrior.” in white and red.', caption: 'Homepage hero' },
      { src: gbD2, alt: 'Guerrero Boxing Gym Our Story page with a section on Coach Lucio, his photo and credentials.', caption: 'Our Story: Coach Lucio' },
      { src: gbD3, alt: 'Guerrero Boxing Gym Training page hero with the headline “Learn the craft. Earn the progress.”', caption: 'Training page' },
      { src: gbD4, alt: 'Guerrero Boxing Gym training section “A place to start. A place to grow.” listing Youth, Adults, Beginners and Competitors.', caption: 'Who we train' },
      { src: gbD5, alt: 'Guerrero Boxing Gym schedule “Evening training, Monday to Friday” with sparring and conditioning times and gym hours.', caption: 'Training schedule' },
      { src: gbD6, alt: 'Guerrero Boxing Gym homepage banner “Monday–Friday 5:00–8:30 PM” above an “Inside Guerrero” photo gallery.', caption: 'Schedule banner and gallery' },
    ],
    phones: [
      { src: gbM1, alt: 'Guerrero Boxing Gym homepage on a phone with the headline “Train like a warrior.” and Explore Training and Join the Gym buttons.', caption: 'Homepage' },
      { src: gbM2, alt: 'Guerrero Boxing Gym “A local gym with a fighter’s heart” section on a phone with photo cards.', caption: 'About section' },
      { src: gbM3, alt: 'Guerrero Boxing Gym Training page on a phone with the headline “Learn the craft. Earn the progress.”', caption: 'Training' },
      { src: gbM4, alt: 'Guerrero Boxing Gym Our Story page on a phone with the headline “Built with the heart of a warrior.”', caption: 'Our Story' },
      { src: gbM5, alt: 'Guerrero Boxing Gym contact page on a phone with the headline “Step into the gym.” over a group photo.', caption: 'Contact' },
    ],
    tone: 'a',
  },
];

// Only published projects are used anywhere on the site.
export const projects: Project[] = allProjects.filter((p) => !p.draft);
