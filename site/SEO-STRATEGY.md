# Solace Productions: SEO, conversion and content strategy

Prepared 2026-12-11. No front-end changes were made. Everything below is a recommendation that needs your approval first.

**How this was done, and its limits**
- The live site could not be fetched from this session (network blocked), so the audit reads the site's source code (the same HTML that is published) and the committed content files.
- Search evidence: two web searches were run. A search for the studio by name did not surface solaceproduction.com; this is consistent with a brand-new site (founded 2026) that is not yet indexed or ranking, but it is a single search, so confirm in Google Search Console.
- No keyword-volume or ranking tool is connected. Demand and competition below are **estimated bands**, not data. Competitor analysis is generic (market-level), because no service area is confirmed and no local results could be checked.
- "Needs confirmation" = the owner must supply or approve it.

---

## A. Executive summary

Solace has a distinctive, fast-feeling, well-built site with real project work, but it is currently written for *brand feel*, not for *search or enquiry*. The three biggest gaps:

1. **Nobody can tell where Solace works.** No city, region or service area appears anywhere in the site copy. For a business aimed at local businesses this is the single largest SEO and trust gap. (Needs confirmation.)
2. **Page titles, headings and copy don't contain the phrases customers search.** The home page H1 is "Creative Agency / Digital presence"; the home page has no custom title or meta description of its own; services are described in brand language ("Your digital presence, built around your business") rather than "website design for small businesses".
3. **Almost all content sits on five pages.** There are no dedicated service pages, no FAQ, no articles, and only three case studies with thin written detail, so there is little for Google to rank beyond the brand name.

The fastest wins (all low effort) are: confirm the service area, give every page a keyword-aware title and description, add a proper home H1 and intro sentence, add FAQs, strengthen the contact form's qualification fields, and set up Google Business Profile and Search Console.

---

## B. Current strengths

- Fast static site (Astro), clean URLs with trailing slashes, canonical tags on every page, HTTPS, sitemap with lastmod, robots.txt with content signals, `llms.txt`, a real 404 page.
- Structured data graph already in place (Organization, WebSite, page type, Service). It is missing business details only because they are not confirmed yet.
- Real work in the portfolio (Kitchen 121, Nail Xpress, Guerrero Boxing Gym) with descriptive, specific image alt text on case-study screenshots.
- Clear four-step process (Understand, Create, Build, Grow) and a personal, hands-on tone that differentiates from large agencies.
- Contact form is accessible (every field labelled, honeypot spam protection) and requires only name, email and message.
- Services content is genuinely useful and honest (what is included, "final scope depends on the project"). Prices were deliberately removed; that remains the owner's call.

## C. Main SEO problems

| # | Problem | Evidence |
|---|---|---|
| 1 | No location or service area anywhere | No city/region in `site.ts`, home, services, studio, contact, or schema |
| 2 | Home page has no own title/description | `index.astro` uses `<Base overHero lightHero>`, so it falls back to "SOLACE — Creative & Digital Studio" and the generic site description |
| 3 | Titles are short brand labels | e.g. "Services — SOLACE", "Studio — SOLACE", "Contact — SOLACE": no service or audience keywords |
| 4 | Home H1 is "Creative Agency" (desktop) / "Digital presence" (phone) with the two hidden by CSS; neither says who it's for or what it does | `HeroSingle.astro` line 51 |
| 5 | One services page for ~7 distinct services, so no page can rank for "photography for small business" etc. | `services.astro` |
| 6 | No FAQ, no articles, no industry pages | no content outside the five pages and 3 case studies |
| 7 | Decorative home images have empty alt (fine for decoration) but the hero banner image of the woman and the service pictures carry no descriptive text, and service pictures are "generated, stock-style" | `HomeSections.astro`, `HeroSingle.astro` |
| 8 | Heavy media: ~29 MB of video and ~11 MB of hero images in `dist`; two videos are about 7 MB each (webm) | `public/video`, `public/hero` |
| 9 | Business details for local SEO are missing: phone, address/service area, hours, social profiles | `site.ts` fields empty |
| 10 | No Terms/Privacy page, and the contact form collects personal data | footer links only Work, Services, Studio, About, Contact |
| 11 | Project pages are not linked to each other by topic and have no "start a similar project" call to action | `[slug].astro` ends with "Next project" |
| 12 | Home sections contain a "3 sites launched / 4 services" fact row that must stay true as projects change | `HomeSections.astro` |

## D. Keyword strategy

**Demand and competition are estimates only (bands), not measured volumes.** Local ("near me", "[area]") keywords cannot be finalised until the service area is confirmed.

Legend: Demand/Competition = H/M/L. "Confirm?" = needs owner confirmation before use.

### Website design

| Keyword | Intent | Demand | Comp. | Target page | Pri. | Why relevant | Confirm? |
|---|---|---|---|---|---|---|---|
| website design for small businesses | Commercial | H | H | New: Website Design for Small Businesses | P1 | Core offer | No |
| small business website design | Commercial | H | H | same | P1 | Same intent, merge on one page | No |
| local business website design | Commercial | M | M | New: Local Business Website Design (or section on the above; see F) | P1 | Matches "local businesses" positioning | No |
| website designer for small business | Commercial | M | H | Website Design for Small Businesses | P2 | Person-oriented variant | No |
| website development for small business | Commercial | M | H | same | P2 | Development part of offer | No |
| custom website design | Commercial | H | H | same (section "custom, not template") | P2 | Matches the "not a template" claim in services copy | No |
| professional website design | Commercial | H | H | same | P3 | Very broad, hard to win early | No |
| website design agency | Commercial | H | H | Home | P3 | Broad; Solace is a studio, "agency" is used in the hero | No |

### Branding and creative

| Keyword | Intent | Demand | Comp. | Target page | Pri. | Why | Confirm? |
|---|---|---|---|---|---|---|---|
| branding for small businesses | Commercial | M | H | New: Branding and Visual Identity | P2 | Offered as "Marketing / Branding" | Yes: confirm the branding scope (logo, identity, guidelines) |
| small business branding agency | Commercial | M | H | same | P3 | | Yes |
| brand identity design | Commercial | M | H | same | P3 | | Yes |
| logo and brand design | Commercial | H | H | same | P3 | Only if logos are actually offered | Yes |
| visual identity for small business | Commercial | L | M | same | P2 | Lower competition | Yes |
| creative agency for small business | Commercial | M | H | Home | P2 | Home hero already says "Creative Agency" | No |

### Content

| Keyword | Intent | Demand | Comp. | Target page | Pri. | Why | Confirm? |
|---|---|---|---|---|---|---|---|
| photography for small business | Commercial | M | M | New: Photography and Video for Businesses | P1 | Offered; pairs with the Kitchen 121 photography project | No |
| business photography | Commercial | M | H | same | P2 | | No |
| commercial photography | Commercial | M | H | same | P3 | Broad; some searchers want large commercial shoots | No |
| video production for small business | Commercial | M | H | same | P2 | Offered; Guerrero footage supports it | No |
| social media content creation | Commercial | H | H | New: Social Media Content Creation | P2 | Offered as "Social Media Management" | Confirm exact scope (posting vs content only) |
| social media photography | Commercial | L | L | Photography and Video for Businesses | P3 | Niche, low competition | No |
| reels and video content for businesses | Commercial | M | M | Social Media Content Creation | P2 | | Confirm reels are offered |

### Marketing and growth

| Keyword | Intent | Demand | Comp. | Target page | Pri. | Why | Confirm? |
|---|---|---|---|---|---|---|---|
| digital marketing for small business | Commercial | H | H | Services / New: SEO and Website Growth | P3 | Broad, dominated by large agencies | Confirm marketing scope |
| SEO for local businesses | Commercial | H | H | New: SEO and Website Growth | P2 | SEO is in the services list | No |
| local business SEO services | Commercial | M | H | same | P2 | | No |
| website SEO support | Commercial | L | M | same | P2 | Matches "SEO foundations" | No |
| small business social media marketing | Commercial | H | H | Social Media Content Creation | P3 | | Confirm |
| website management for small business | Commercial | L | L | New: Website Support and Management | P1 | Low competition, a distinct paid service | No |

### Local keywords (blocked until confirmed)

| Keyword | Intent | Demand | Comp. | Target page | Pri. | Confirm? |
|---|---|---|---|---|---|---|
| creative agency near me | Local commercial | M | M | Home + Google Business Profile | P1 | Yes: needs a real service area |
| web design agency near me | Local commercial | H | H | Local Business Website Design | P1 | Yes |
| website designer [SERVICE AREA] | Local commercial | M | M | Local Business Website Design | P1 | Yes: area not confirmed |
| branding agency [SERVICE AREA] | Local commercial | L | M | Branding page | P2 | Yes |
| photography for businesses [SERVICE AREA] | Local commercial | L | M | Photography page | P2 | Yes |
| digital marketing agency [SERVICE AREA] | Local commercial | M | H | SEO and Growth page | P3 | Yes |

**Hint for the owner (not a conclusion):** two of the three portfolio clients are described on their case-study pages as being in Marietta, Georgia and Norcross, Georgia. That suggests the Atlanta area, but a client's location does not tell us where Solace is based or whom it serves. **Needs confirmation.**

## E. Page-by-page recommendations

All titles/descriptions below are **proposals with a placeholder** for the area; keep titles under about 60 characters and descriptions under about 155.

### Home (`/`)
- **Title (now generic):** propose `Website Design for Small Businesses | Solace Productions` (add the area once confirmed: `... in [Area]`).
- **Description:** "Solace is a creative and digital studio that designs, builds and launches websites for local businesses, with photography, video and ongoing support. Start a project."
- **H1:** make one visible H1 that says who/what, e.g. "Websites and digital content for local businesses" (the stylised "Creative Agency" text can remain as a graphic/tag). Needs your wording approval.
- Add a short "who we help" line, three proof points tied to real facts (founded 2026, 3 sites launched, the real projects), an FAQ block (see H), and internal links to Services, Work, Studio, Contact.
- One primary CTA ("Start a project") repeated at hero, mid-page and closing; keep "Request a quote" as the secondary label only on Services.
- The hero uses AI-generated images; fine as decoration, but do not describe them as client work.

### Work (`/work/`)
- Title now "Work — SOLACE". Propose `Our Work: Websites for Restaurants, Salons and Gyms | Solace Productions`.
- H1 is good tone, but add one sentence naming the industries (restaurant, nail salon, boxing gym) and link each to its case study.
- Add a "start a similar project" CTA under the grid.

### Services (`/services/`)
- Title now "Services — SOLACE". Propose `Website Design, Content, Social Media and Branding | Solace Productions`.
- H1 "Your digital presence, built around your business." is attractive but keyword-free; propose adding a visible subline: "Website design and development, photography and video, social media and branding for local businesses."
- Split into dedicated pages (see F) and keep this page as the hub that links to them.
- Pricing stays hidden unless you decide otherwise (your standing rule).

### Studio (`/studio/`)
- Title now "Studio — SOLACE". Propose `About Solace Productions: a Personal Creative and Digital Studio`.
- Add a visible About-style intro that states what the studio is, when it was founded (2026), where it works (**needs confirmation**) and who runs it (**needs confirmation**).
- Add an FAQ (see H) and link to Work and Contact.

### Contact (`/contact/`)
- Title "Contact — SOLACE". Propose `Start a Project | Contact Solace Productions`.
- See K for form changes.

### Case studies (`/work/<slug>/`)
- Titles are just the client name ("Nail Xpress — SOLACE"). Propose `Nail Xpress: Website Design for a Nail Salon in [Area]`-style titles, using only confirmed facts.
- See the case-study structure in F.

## F. New page recommendations

Create a page only when there is original, useful content for it. Order by priority:

| Page | Priority | Unique content it needs | Confirm? |
|---|---|---|---|
| Website Design for Small Businesses (`/services/website-design/`) | P1 | Who it's for, what's included (from the existing services copy), process, what to prepare, FAQs, the three real projects as proof | Scope wording only |
| Website Support and Management (`/services/website-management/`) | P1 | What management covers (hosting, maintenance, changes), who it suits, how it works after launch | Pricing display: your call |
| Photography and Video for Businesses | P2 | Real examples (Kitchen 121 photography, Guerrero footage), shoot process, deliverables | Confirm what you offer and shoot locations |
| Social Media Content Creation | P2 | Content types, workflow, how content ties back to the website | Confirm scope (content only vs managing accounts) |
| Branding and Visual Identity | P2 | Process, deliverables, how it affects the site | Confirm scope |
| SEO and Website Growth | P2 | What "SEO foundations" includes, reporting, realistic expectations | Confirm scope |
| Local Business Website Design (location page) | P2 | Genuine local information, local examples | **Yes**: service area |
| Industry pages: restaurants, nail salons / beauty, gyms | P3 | Industry-specific needs, with the real project as the example. Create only for industries you have actually worked in | Confirm each |
| Terms / Privacy | P1 for trust and the form | Real policy text | **Yes**: owner/legal wording |

**Avoid:** a separate page per keyword variant, "near me" pages, or industry pages with no real project behind them.

**Case-study structure (for each of Kitchen 121, Nail Xpress, Guerrero):** industry; business challenge; Solace's role; work completed; design and technology decisions; content or branding work; outcome (**only when verified**, otherwise omit); images; "start a similar project" link. The existing pages already have facts strip, stats, palette, typography, features and pages; the missing parts are the *challenge*, *Solace's role*, and a call to action. Challenge and outcome text must come from the owner. **No testimonials or results should be added unless real.**

## G. Local SEO recommendations

- **Business details to confirm:** legal/public business name (the site says "Solace Productions" in schema and "Solace" in most copy: pick one consistent name), phone, email (dani@solaceproduction.com is on the site), hours, service area, whether there is a public address.
- **Google Business Profile:** create or claim one. If Solace works at clients' locations or online and has no public storefront, set it up as a **service-area business** with the address hidden and service areas listed; do not publish an address you do not want public. Suggested primary category (to verify in the GBP category list): *Website designer* or *Web design company*, with secondary categories such as *Graphic designer*, *Photographer* or *Video production service* only if offered.
- Add services, a short description, real photos (work, studio, team only if confirmed), and a link to `/contact/`.
- **Structured data:** change Organization to `ProfessionalService` (or keep Organization) once phone and area are known; add `areaServed`, `telephone`, `sameAs` (profiles you actually have). Only publish what is real.
- **Reviews:** ask the three launched clients for reviews on Google (a link to the GBP review form). Don't buy, fake, or incentivise.
- **Directories / consistency:** the same name, email, phone and website on Google, Bing Places, Apple Business Connect, Facebook/Instagram, LinkedIn, and relevant directories (Clutch is a common one for agencies; apply only if eligible).
- **Local proof:** the real client sites likely sit in specific towns; if the owner confirms, mention them on case-study pages (the pages already carry Marietta and Norcross for two clients).

## H. Content plan

Aim for useful guides tied to the services. Publish in this order. All end with the primary CTA to `/contact/` and link to the relevant service page.

| # | Target keyword | Intent | Suggested title | Outline | Internal links |
|---|---|---|---|---|---|
| 1 | what a small business website needs | Informational | What Should a Local Business Include on Its Website? | Essentials (services, contact, hours, proof), mobile, speed, how to show real photos | Website Design, Work |
| 2 | website design vs development | Informational | Website Design vs Website Development: What's the Difference? | Definitions, who does what, how Solace combines them | Website Design |
| 3 | how to plan a website | Informational | How to Plan a Website Before Design Begins | Goals, pages, content, examples, approvals | Studio (process), Contact |
| 4 | what to prepare before hiring a web designer | Informational | What to Prepare Before You Hire a Web Designer | Checklist: logo, photos, text, examples, domain | Contact |
| 5 | new business website content | Informational | What Content Does a New Business Website Need? | Pages, photos, text, calls to action | Photography, Website Design |
| 6 | how much does a small business website cost | Commercial/informational | How Much Does a Small-Business Website Need to Cost? | Factors only; **no invented prices** unless the owner approves | Website Design, Contact |
| 7 | website maintenance | Informational | How Often Should a Small Business Update Its Website? | Updates, security, content freshness | Website Management |
| 8 | branding and websites | Informational | How Branding Affects a Small Business Website | Consistency, colours, type, photography | Branding |
| 9 | business photography | Informational | Why Local Businesses Need Professional Photography | Trust, conversion, examples from the Kitchen 121 project | Photography |
| 10 | social media content for websites | Informational | How Social Media Content Supports Your Business Website | Content reuse, consistency | Social Media |

**Home / Studio / Services FAQs (draft questions; answers from owner or site facts):** What does Solace do? Who is it for? What happens after I submit the form? How long does a website take? (**Needs confirmation**) Do you manage the site after launch? (yes, per services copy) What do I need to prepare? Where do you work? (**Needs confirmation**) Can you do photography and video too? Mark FAQ with FAQ schema only if the content is visible on the page.

## I. Competitor opportunities

Generic, market-level comparison, since no local competitors were checked and the search tool could not be pointed at a service area. Pricing evidence from a search of competitors' published packages showed wide variation (one US agency lists a basic package at $500 to $3,000; other guides give $2,500 to $8,000 for starter and $8,000 to $25,000 for growth tiers), and sources conflict, so treat these as rough benchmarks (sources: [ManyPixels](https://www.manypixels.co/blog/web-design/website-design-packages), [Onenine](https://onenine.com/website-design-pricing-packages/), [WebFX](https://www.webfx.com/web-design/pricing/packages), [ProfileTree](https://profiletree.com/small-business-web-design-package/), [Clutch](https://clutch.co/web-designers/packages)).

| Dimension | Typical competitor | Opportunity for Solace |
|---|---|---|
| Service clarity | Long list of generic services | Distinct four-part offer (Websites, Content, Social, Marketing/Branding) that works together |
| Industry positioning | "All industries" | Proven niches: restaurants, salons, gyms (only with real projects) |
| Portfolio depth | Screenshots, little story | Case studies with challenge, role, decisions (needs owner input) |
| Pricing transparency | Hidden or vague | Your call; the launch pricing exists in `services.ts` but is deliberately not shown. If you ever show it, keep it consistent |
| CTAs | Generic "Contact us" | Specific "Start a project" with a form that qualifies |
| Local relevance | Strong at the big agencies | A confirmed local focus is a differentiator for a small studio |
| Content quality | Thin blog posts | Specific, honest guides from real project experience |
| Technical SEO | Often heavy WordPress/page-builder sites | Solace's static, fast site is a real advantage; keep media weight in check |
| Differentiation | "We are passionate" language | Hands-on small-studio process; technology plus human direction (already on the Studio page) |

## J. Technical SEO checklist

| Item | Status (from source) | Action |
|---|---|---|
| Crawlability / indexation | No noindex tags found; sitemap-index and sitemap-0 exist; robots allows all | Verify in Search Console |
| robots.txt | Allows all, sitemap listed, `Content-Signal` set | OK |
| Sitemap | lastmod now emitted from the latest commit date | Submit in Search Console; consider excluding `/404/` |
| Canonical | On every page, built from path and site URL | OK |
| Titles/descriptions | Home has none of its own; others brand-only | See E |
| Headings | Home H1 is two hidden alternatives; Services has several H2 "statements" with no keyword | See E |
| Internal links | Footer has Work, Services, Studio, About, Contact; no body links between services and projects | Add body links, breadcrumbs on project pages |
| Image alt text | Case-study screenshots: good, descriptive. Home: decorative images use empty alt. | Give meaningful alt to non-decorative images (hero banner if it carries meaning) |
| Image filenames | Mostly descriptive on case studies (desktop-3, mobile-4). Hero uses generic names (banner2-d, agency-1) | Rename on next change (cache busting is already used) |
| File sizes | About 29 MB of video and 11 MB of hero images in the build; two `.webm` of about 7 MB each; hero WebPs vary | Compress; lazy-load; preload only the first video; check on a phone connection |
| Page speed | Built with Astro, images through AVIF/WebP; videos use `preload="none"` | Run PageSpeed Insights on live URL (couldn't be run here); watch LCP on the home banner (WebGL canvas) |
| Mobile usability | Verified earlier at 390 px: no horizontal scroll | Re-check after any layout change |
| Structured data | Organization + WebSite + page type + Service | Add phone, address/service area, sameAs when confirmed; consider FAQPage on pages with visible FAQs |
| Accessibility | Labelled form fields, skip-friendly structure; heavy motion respects reduced-motion | Run an axe/Lighthouse audit; check colour contrast in the dark theme and on the hero |
| Contact friction | 3 required fields, honest honeypot | See K |
| Legal | No Terms/Privacy page | Add (**needs confirmation**) |
| Agent files | `llms.txt`, Markdown pages, WebMCP tools live | OK; MCP server card skipped (no MCP server exists) |

## K. Conversion improvements

- **Heading:** "Tell us about your business. We'll reply personally." is warm but vague; propose "Start a project" as the H1, with the current line as the subhead.
- **What happens next:** add a three-step block under the form: 1) you send the form, 2) we review and reply, 3) we agree the scope. **Do not state a response time unless the owner confirms one.**
- **Fields:** current form is name, email, services ticked, "other need", budget (optional), message. Suggest adding, all optional: **business type** (dropdown: restaurant, salon/beauty, gym/fitness, retail, other), **desired timeline** (dropdown), **existing website or social link**. Keep budget optional (or remove if you prefer not to collect it). Make "message" optional if the other fields give enough context to lower friction (your decision).
- Add a visible direct email link and, once confirmed, a phone number, as alternatives to the form.
- Show a "Start a project" button persistently in the header on all pages (the home page already has CTAs).
- Add a short trust line near the form drawn from true facts (e.g., "Founded 2026, three sites launched") and 1-2 real project thumbnails.
- Add reCAPTCHA-free spam protection (the honeypot already exists); keep Formspree.
- Track the form: Search Console and Google Analytics events or Formspree redirects to a "thank you" page that can be tracked as a conversion.

## L. Prioritized implementation plan

| # | Problem | Recommended change | Page/asset | Reason | Priority | Effort | Needs owner |
|---|---|---|---|---|---|---|---|
| 1 | No service area | Decide and state city/region/radius | Site-wide, schema, GBP | Foundation of all local SEO | P1 | Low | **Yes** |
| 2 | Home has no title/description | Write both with keywords | Home | Ranking and click-through | P1 | Low | Yes (approve wording) |
| 3 | Brand-only titles on other pages | Keyword-aware titles and descriptions | All pages | Ranking | P1 | Low | Yes (approve) |
| 4 | Vague home H1 | One visible, descriptive H1 | Home | Relevance, clarity | P1 | Low | Yes |
| 5 | Search Console not confirmed | Verify property, submit sitemap, check indexing | Off-site | Visibility into indexing | P1 | Low | Yes (access) |
| 6 | Google Business Profile | Create/claim, service-area setup | Off-site | Local pack visibility | P1 | Low | **Yes** |
| 7 | Contact form low on qualification | Add business type, timeline, link; add "what happens next" | Contact | Better leads, less friction | P1 | Low | Yes (approve fields) |
| 8 | No Terms/Privacy | Add pages | New | Trust, form compliance | P1 | Medium | **Yes** (legal text) |
| 9 | One services page | Dedicated pages: Website Design, Website Management | Services | Rank for core terms | P2 | Medium | Scope wording |
| 10 | Photography/Video, Social, Branding, SEO pages | Create after owner confirms scope | Services | Rank for secondary terms | P2 | Medium | **Yes** |
| 11 | Case studies thin on story | Add challenge, role, decisions, CTA | `/work/<slug>/` | Proof, conversion | P2 | Medium | **Yes** (facts) |
| 12 | No FAQs | Add visible FAQs to Home, Services, Studio | Multiple | Long-tail, trust; FAQ schema | P2 | Low | Yes |
| 13 | No internal links in body | Link services to projects, projects to services | All | Crawl, relevance | P2 | Low | No |
| 14 | Missing schema fields | Add phone, address/area, sameAs | `site.ts` | Rich entity signals | P2 | Low | **Yes** |
| 15 | Heavy media | Compress videos/images, check LCP | `public/video`, `public/hero` | Page speed | P2 | Medium | No |
| 16 | Reviews | Ask the three clients to review on Google | Off-site | Trust, local ranking | P2 | Low | **Yes** |
| 17 | No articles | Publish the 10 guides above | New `/guides/` | Authority, long-tail | P3 | High | Approve topics |
| 18 | Industry pages | Restaurants, salons, gyms, once projects back them | New | Niche authority | P3 | Medium | **Yes** |
| 19 | Backlinks/authority | Client site footer credits (with permission), directories, local partnerships | Off-site | Authority | P3 | Medium | **Yes** |
| 20 | Measurement | Search Console reviews, analytics, conversion tracking | Off-site | Learn and iterate | P3 | Low | Yes (access) |

## M. 90-day roadmap

**Days 1-30: foundations**
- Confirm service area, business name, phone, hours, social profiles (see N).
- Verify Search Console, submit the sitemap, check indexing of all pages.
- Rewrite home, services, studio, work and contact titles and descriptions; one clear home H1 and intro.
- Add "what happens next" and the qualifying fields to the contact form.
- Create Google Business Profile; add schema fields once confirmed.
- Add Terms/Privacy.

**Days 31-60: structure and proof**
- Build Website Design and Website Management pages; add the other service pages as scope is confirmed.
- Expand the three case studies (challenge, role, decisions, CTA) with owner-supplied facts.
- Add FAQs with schema; add body internal links.
- Local SEO: directory profiles, request first reviews.
- Compress heavy media; recheck speed.

**Days 61-90: authority and optimisation**
- Publish the first 4 to 6 guides from the content plan.
- Build industry pages only for industries with real projects.
- Competitor gap review once the area is confirmed (check the real local results).
- Search Console analysis (queries, impressions, click-through, indexed pages), then adjust titles and content.
- Conversion tests: contact page heading and field changes; compare form submissions.

## N. Questions requiring owner confirmation

1. **Where is Solace based, and what is the service area/radius?** (city, region, remote or on-site)
2. Do you want a **public address**, or a service-area setup with the address hidden?
3. **Business phone number** and **hours / contact availability**.
4. The **public business name** to use everywhere ("Solace Productions", "Solace Production" in the domain and CLAUDE notes, or "Solace").
5. **Social and directory profiles** to link (Instagram, Facebook, LinkedIn, Google Business Profile, Clutch, etc.).
6. Exact **scope** of Photography, Video, Social Media, and Marketing/Branding (do you offer logos and brand identity? reels? managing accounts?).
7. Whether to **show pricing** (it is currently hidden on purpose).
8. A **response-time promise** (only if you want to state one).
9. **Founder or team background** to put on the Studio page.
10. Facts for each case study: client challenge, your role, verified outcomes, any real client quotes (none will be invented).
11. **Terms and Privacy** wording.
12. Permission to add **"site by Solace"** credits to client sites for backlinks.
13. Whether the **AI-generated hero and service images** should stay, or be replaced with real photography over time.
14. Whether you have **Search Console, Google Analytics or Google Business Profile** access, and who should be added.

---

*Sources used from search: [ManyPixels](https://www.manypixels.co/blog/web-design/website-design-packages), [Onenine](https://onenine.com/website-design-pricing-packages/), [WebFX](https://www.webfx.com/web-design/pricing/packages), [ProfileTree](https://profiletree.com/small-business-web-design-package/), [Clutch](https://clutch.co/web-designers/packages). These are agency marketing pages with conflicting figures; they are benchmarks, not evidence for Solace pricing.*
