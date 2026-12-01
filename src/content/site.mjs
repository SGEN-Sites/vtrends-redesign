// site.mjs: the ONE source of facts for the build. Nothing here is typed from memory: every entry names where it
// was read. Live site = www.vtrends.us crawled 2026-12-01 (audit/raw/). VM = Vision Monday, Daniel Breeman,
// "Vision Trends: Supporting Independent ECPs and Their Patients", 26 Feb 2023. Feed = the podcast's RSS feed.
// Brief = the operator's brief and the brand book (Vision Trends proposal, Nov 2026).

export const SRC = {
  live: { label: 'vtrends.us', url: 'https://www.vtrends.us/', date: 'captured 1 Dec 2026' },
  vm: { label: 'Vision Monday', url: 'https://www.visionmonday.com/business/article/vision-trends-supporting-independent-ecps-and-their-patients', date: '26 Feb 2023' },
  feed: { label: 'No Fear, No Limits podcast', url: 'https://vtrends.podbean.com/' },
  census25: { label: 'U.S. Census Bureau, Vintage 2025 population estimates', url: 'https://www.census.gov/programs-surveys/popest/data/tables.html', date: 'estimates for 1 Jul 2025' },
  cbp23: { label: 'U.S. Census Bureau, County Business Patterns 2023 (NAICS 621320, offices of optometrists)', url: 'https://www.census.gov/programs-surveys/cbp.html', date: '2023 data' },
  npi: { label: 'CMS NPI Registry', url: 'https://npiregistry.cms.hhs.gov/', date: 'queried 9 Nov 2026' },
};

export const SITE = {
  name: 'Vision Trends',
  legalName: 'Vision Trends, Inc',
  origin: 'https://www.vtrends.us',
  phone: '832-281-2020',
  tel: 'tel:+18322812020',
  email: 'memberservices@vtrends.us',
  address: { street: '26014 Budde Rd.', city: 'The Woodlands', region: 'TX', zip: '77380', country: 'US' },
  directions: 'https://maps.apple.com/?daddr=26014+Budde+Rd,+The+Woodlands,+TX+77380',
  memberPortal: 'https://members.vtrends.us/',
  remoteSupport: 'http://visiontrends.office-on-the.net:8040/',
  facebook: 'https://www.facebook.com/VTrends2020',
  podcastHome: 'https://vtrends.podbean.com/',
  pulse: 'https://vimeo.com/showcase/8096214',
  founded: 2007,
  line: 'Strength. Clarity. Partnership.', // live header strapline
  // live, about page H1 (the brand line)
  promise: 'Built by Independents for Independents',
};

// ---- the three tiers, word for word from vtrends.us /membership (and the home page, identical) ----
export const TIERS = [
  {
    id: 'silver', name: 'Silver', price: 249, fit: 'Entry-level membership for entry-level practices', headline: 'Basic Savings',
    items: ['Exclusive Negotiated Discounts', 'Basic Rebates', 'Free Business Analytics', '5% VT Lab Solutions Rebate', '25% Annual Meeting Reimbursement', 'CC Processing (Flat Fee or Surcharge)', 'Annual Practice Review', 'Insurance Billing Services', 'Insurance Credentialing Services'],
  },
  {
    id: 'gold', name: 'Gold', price: 499, fit: 'Best for medium-sized practices', headline: 'Access to Lab Ownership, Increased Rebates',
    items: ['Exclusive Negotiated Discounts', 'Enhanced Rebates', 'Free Business Analytics', '7% Rebate - VT Lab Solutions', '50% Annual Meeting Reimbursement', 'Credit Card Processing', 'Annual Practice Review', 'Discounted Insurance Billing Services', 'Discounted Insurance Credentialing Services', 'Bookkeeping Services'],
  },
  {
    id: 'platinum', name: 'Platinum', price: 749, fit: 'High Volume practices', headline: 'Maximum Profitability, Maximum Partnership',
    items: ['Exclusive Negotiated Discounts', 'Total Rebates', 'Free Business Analytics', '10% Rebate - VT Lab Solutions', '100% Annual Meeting Reimbursement', 'Credit Card Processing + AI Integration with EHR', 'Semi-Annual Practice Review', 'Discounted Insurance Billing Services', 'Discounted Insurance Credentialing Services', 'Bookkeeping Services', 'Fractional Accounting Services', 'Practice Valuation Services', 'Doctor Buy-in Financing Program'],
  },
];
// live home + membership: the extra levels, described nowhere else on the site
export const EXTRA_LEVELS = 'Plus, Vision Trends offers additional membership levels for independent practice owners building a cold start practice or owning multiple locations.';

// Side-by-side rows. Each cell is the tier's own wording (or null = not listed for that tier on vtrends.us).
export const TIER_ROWS = [
  ['Negotiated vendor discounts', ['Exclusive Negotiated Discounts', 'Exclusive Negotiated Discounts', 'Exclusive Negotiated Discounts']],
  ['Vendor rebates', ['Basic Rebates', 'Enhanced Rebates', 'Total Rebates']],
  ['Business analytics', ['Free Business Analytics', 'Free Business Analytics', 'Free Business Analytics']],
  ['VT Lab Solutions rebate', ['5%', '7%', '10%']],
  ['Lab ownership', [null, 'Access to Lab Ownership', 'confirm']],
  ['Annual meeting reimbursement', ['25%', '50%', '100%']],
  ['Card processing', ['CC Processing (Flat Fee or Surcharge)', 'Credit Card Processing', 'Credit Card Processing + AI Integration with EHR']],
  ['Practice review', ['Annual Practice Review', 'Annual Practice Review', 'Semi-Annual Practice Review']],
  ['Insurance billing', ['Insurance Billing Services', 'Discounted Insurance Billing Services', 'Discounted Insurance Billing Services']],
  ['Insurance credentialing', ['Insurance Credentialing Services', 'Discounted Insurance Credentialing Services', 'Discounted Insurance Credentialing Services']],
  ['Bookkeeping', [null, 'Bookkeeping Services', 'Bookkeeping Services']],
  ['Fractional accounting', [null, null, 'Fractional Accounting Services']],
  ['Practice valuation', [null, null, 'Practice Valuation Services']],
  ['Doctor buy-in financing', [null, null, 'Doctor Buy-in Financing Program']],
];

// ---- live copy blocks (verbatim) ----
export const LIVE = {
  homeH1: 'Membership Means Everything',
  homeIntro: 'Independent practices are built stronger and rise higher when they’re backed by a business partner with solutions built for lasting success.',
  homeList: ['Exclusive savings for improved cost of goods.', 'Access to a premier ophthalmic lab.', 'Experienced insurance billing and credentialing support.', 'Financial programs that move your practice forward.', 'Training that elevates every member of your team.'],
  homeNext: 'Your next level starts with a simple conversation. Discover what a Vision Trends membership can mean to your practice’s future.',
  means: 'Vision Trends Means More:',
  pillars: [
    { h: 'Power of Choice', p: 'We build and deliver proven programs through trusted partners, empowering you to choose the solutions that make the most sense for your practice. You stay independent while accessing the resources you need to grow.' },
    { h: 'Business Solutions', p: 'Our purpose‑built programs tackle your biggest operational challenges, including: Insurance administration, Staff training, Cost‑of‑goods management, and Support services such as: credit card processing and bookkeeping' },
    { h: 'Industry Partnerships', p: 'With over 100 vendor partners, you gain access to top offerings across every area of your practice - including exclusive programs like: In‑office finishing single vision and progressive lenses for VSP members, Free and/or discounted website and digital marketing with Eyecare Pro, Free practice subscription to ABB Analytics' },
    { h: 'Membership Engagement', p: 'Connect, learn, and innovate through: National annual events, Local market dinner meetings, Peer2Peer Practice Meetings, All designed to help you collaborate, share ideas, and drive meaningful growth in your practice.' },
  ],
  closing: 'More savings. More support. More freedom.',
  closingHome: 'More savings. More support. More freedom for independent practices.',
  aboutP1: 'Dr. Michael Toups founded Vision Trends nearly 20 years ago with his, now-retired, long-time friend and business partner: Dr. Douglas Inns. They believed the doctor is the best person to make decisions regarding their patients’ care, not a buying group or private equity firm.',
  aboutP2: 'Over the years, our passion has driven us to empower the success of independent optometry by creating practical solutions, building industry partnerships and delivering the power of choice to the independent. Every practice is unique, every patient deserves personalized care and Vision Trends is here to help the independent increase profitability while ensuring high-quality patient care.',
  team: 'No corporate overlords, just a team of people dedicated to the future of independent optometry. We’re here for you.',
  membershipIntro: ['A Vision Trends membership means everything. As a member you get access to the latest products, services and solutions from across the optometric landscape.', 'You’re able to stay ahead of the competition, while providing the best care to your patients, making the best business decisions for your practice and growing your profitability.'],
  membershipMeans: [
    'A dedicated doctor alliance, focused on increasing your profitability',
    'Discounts and Rebates on everything you need for your practice',
    'More than 100 vendor programs, all designed with your business needs in mind',
    'Free business analytics subscription with ABB Analytics',
    'Free web hosting with EyeCarePro',
    'Access to our founder - Dr. Michael Toups who built a 6 location practice in the North Houston area for over 30 years.',
    'Vision Trends subsidized practice builder programs',
    'Access to our Vision Trends exclusive solutions: Insurance, Financial, Lab, Learning',
  ],
  noRoyalty: 'NO FRANCHISE ROYALTY FEES or BRAND REQUIREMENTS.',
  ownDoctor: 'You are your own doctor and an entrepreneur; we help you stay that way.',
  fpaH: 'A Free Practice Analysis Can Make All the Difference',
  fpaP: 'We’ll take a look at current practice and show you the areas where we can make instant impacts.',
  solutionsIntro: 'Vision Trends supports independent optometry through both industry partnerships AND in-house, purpose-built solutions. Vision Trends exclusive solutions are only available to VT members, giving you the edge you need to be competitive and profitable.',
  vendorsH1: 'Building Industry Partnerships',
  vendorsP: ['We offer our members choice and we want to partner with you to support independent optometry.', 'Get in touch to see if becoming a preferred Vision Trends vendor partner is the right fit for your organization.'],
  vendorsIntro: 'Vision Trends builds industry partnerships that support every area of the optometric practice. Become a preferred vendor partner today!',
};

// ---- proof (each with its source) ----
export const PROOF = {
  vendors: { n: '100+', t: 'vendor partners and programs', src: SRC.live },
  offices: { n: '360', t: 'practice offices in 32 states', src: SRC.vm, note: 'as of 2023' },
  founded: { n: '2007', t: 'founded by two optometrists', src: SRC.vm },
  royalty: { n: '$0', t: 'franchise royalty fees or brand requirements', src: SRC.live },
  receivables: { n: '20%–30%', t: 'average increase in insurance receivables for members using VT insurance billing', src: SRC.live, flag: 'basis of the average' },
  founder: { n: '30+', t: 'years Dr. Toups spent building a six-location practice in North Houston', src: SRC.live },
};

// ---- people ----
export const TEAM = [
  { slug: 'michael-toups', name: 'Michael Toups', role: 'Founder, President', od: true },
  { slug: 'troy-hall', name: 'Troy Hall', role: 'Chief Operating Officer' },
  { slug: 'kyle-toups', name: 'Kyle Toups', role: 'Chief Business Officer' },
  { slug: 'elias-malespin', name: 'Elias Malespin', role: 'Marketing Director' },
  { slug: 'erin-cochran', name: 'Erin Cochran', role: 'Sales Director' },
  { slug: 'holly-schultz', name: 'Holly Schultz', role: 'Insurance Solutions Director' },
  { slug: 'veronica-gonzalez', name: 'Veronica Gonzalez', role: 'Member Services' },
  { slug: 'crystal-patterson', name: 'Crystal Patterson', role: null },
  { slug: 'jackie-pelkey', name: 'Jackie Pelkey', role: null },
];

// live home testimonials, word for word (practice names as captured)
export const STORIES = [
  { id: 'ryf', name: 'Scott Ryf, OD', practice: 'Eye Trends - Memorial', quote: 'I’ve known Dr. Toups for over 30 years...It’s all about family with Dr. Toups and the Vision Trends group.', short: 'It’s all about family with Dr. Toups and the Vision Trends group.' },
  { id: 'strong', name: 'Jane Strong, OD', practice: 'Strong Vision Center', quote: 'What brought me in to Vision Trends was the special pricing and increased profit, but what’s kept me are the relationships built, camaraderie and learning practice management tips from friends at the meetings.', short: 'What’s kept me are the relationships built, camaraderie and learning practice management tips from friends at the meetings.' },
  { id: 'howell', name: 'Brett Howell, OD', practice: 'Eyecare of Catoosa Hills', quote: 'Any part of your practice, you need help with, they have a tool. You don’t have to go anywhere else.', short: 'Any part of your practice, you need help with, they have a tool.' },
];

// Vision Monday, 26 Feb 2023: attributable quotes
export const PRESS = [
  { who: 'Dr. Michael Toups, co-founder and president', q: 'Year in and year out, we have seen the same two major pain points affecting independent optometric practices: stagnant insurance reimbursements resulting in lower profit, and the challenge of hiring and retaining quality staff.' },
  { who: 'Dr. Michael Toups', q: 'We can’t change what’s happening in the industry, but we can advocate for the important role independent optometry plays in the eye health and vision wellness of the vision care consumer.' },
  { who: 'Dr. Douglas Inns, co-founder', q: 'At the height of the pandemic, the Vision Trends team found itself supporting our members in a completely different manner.' },
  { who: 'Troy Hall, chief operating officer', q: 'Unless the independent practice owner owns stock in these companies, they aren’t seeing the financial advantages of market consolidation. They are likely paying higher prices for the same products and services.' },
];
export const VM_FOUNDING = '“to protect the success of independent optometry, first and foremost.”';

// ---- events (live: Membership Engagement) ----
export const EVENTS = [
  { id: 'national', name: 'National annual events', icon: 'calendar', photo: 'event-2', text: 'The once-a-year gathering of the alliance: education, vendor partners and the doctors you only see once a year.' },
  { id: 'dinners', name: 'Local market dinner meetings', icon: 'people', photo: 'event-1', text: 'A table of practice owners from your own market, with time to compare notes on what is working right now.' },
  { id: 'p2p', name: 'Peer2Peer Practice Meetings', icon: 'handshake', photo: 'event-3', text: 'Owners helping owners: practical practice management, shared openly between members.' },
];

// ---- podcast (RSS feed, fetched 2026-12-01) ----
export const PODCAST = {
  name: 'No Fear, No Limits', host: 'Dr. Richard Kattouf',
  hostRole: 'Director of Education and Professional Relations for Vision Trends and owner of Kattouf Consulting Services', hostRoleSrc: 'episode notes, 13 Oct 2022',
  episodes: [
    { slug: 'drs-michael-toups-and-douglas-inns', title: 'No Fear, No Limits: Drs. Michael Toups and Douglas Inns', guest: 'Drs. Michael Toups and Douglas Inns', date: '2023-05-31', min: 22, link: 'https://vtrends.podbean.com/e/no-fear-no-limits-drs-michael-toups-and-douglas-inns/', audio: 'https://mcdn.podbean.com/mf/web/dpgvm8/Toups_and_Inns_episode_final7f2at.mp3', notes: 'Dr. Richard Kattouf interviews the owners and founders of Vision Trends, the nation’s largest, truly independent optometric alliance, and delves into their history, their motivation and their willingness to try new things, even if it ended in failure.', founders: true },
    { slug: 'dr-millicent-knight', title: 'No Fear, No Limits: Dr. Millicent Knight', feedTitle: 'No Fear, No Limits - Dr. Knight Millicent', guest: 'Dr. Millicent Knight', date: '2025-10-28', min: 43, link: 'https://vtrends.podbean.com/e/no-fear-no-limits-dr-knight-millicent/', audio: 'https://mcdn.podbean.com/mf/web/jy6uggas6cqm2kri/No_Fear_No_Limits_-_Dr_Knight_audio_only9sfff.mp3', notes: 'Join Dr. Richard Kattouf as we journey through Dr. Millicent Knight’s CV, hear about her struggles, the risks she’s taken and ultimately the success she’s achieved in the world of optometry.' },
    { slug: 'dr-howard-fried', title: 'No Fear, No Limits: Dr. Howard Fried', guest: 'Dr. Howard Fried', date: '2024-09-06', min: 29, link: 'https://vtrends.podbean.com/e/no-fear-no-limits-dr-howard-fried/', audio: 'https://mcdn.podbean.com/mf/web/8e5t78vjrvptbryd/Fried_final_audio_only7fo9t.mp3', notes: 'Join us as we talk with Dr. Howard Fried, founder and president of Digital Optometrics and learn about his approach to optometry and business and how he found another avenue for success outside of the exam chair.' },
    { slug: 'dr-andy-feltz', title: 'No Fear, No Limits: Dr. Andy Feltz', guest: 'Dr. Andy Feltz', date: '2022-10-13', min: 32, link: 'https://vtrends.podbean.com/e/andyfeltz/', audio: 'https://mcdn.podbean.com/mf/web/qagxwb/No_Fear_No_Limits_Feltz6irp2.mp3', notes: 'Our host, legendary Dr. Richard Kattouf (Director of Education and Professional Relations for Vision Trends and owner of Kattouf Consulting Services) interviews Dr. Andy Feltz, owner of 360care - one of the nation’s leading ancillary care groups. Listen as Dr. Feltz describes his journey to success, the fear and limitations others tried to place on him and his current mindset as he faces the future. Vision Trends is a fiercely independent, solutions driven and truly transparent optometric alliance focused on the future of independent optometry. We are privately owned by two optometrists, who like you, wanted to build their business and their profits on their own terms.' },
  ],
};

// ---- the story (brief + brand book + live + VM) ----
export const TIMELINE = [
  { id: 'chair', when: 'Over 30 years', title: 'Six practices, built from the owner’s chair', text: 'Dr. Michael Toups builds a six-location practice in North Houston. Every problem an independent owner meets, he meets first.', blur: 9 },
  { id: 'founding', when: '2007', title: 'Two optometrists start an alliance', text: 'Dr. Toups and his long-time friend Dr. Douglas Inns found Vision Trends “to protect the success of independent optometry, first and foremost.”', blur: 6 },
  { id: 'cares', when: '2017', title: 'VT Cares', text: 'Hurricanes hit member practices. Vision Trends creates VT Cares to help members hurt by natural disasters.', blur: 3.5 },
  { id: 'reach', when: '2023', title: '360 offices in 32 states', text: 'The alliance serves 360 optometric practice offices across 32 states, still run from The Woodlands.', blur: 1.5 },
  { id: 'today', when: 'Today', title: 'Still independent. Still in focus.', text: 'No franchise royalties, no brand requirements, no corporate overlords: an alliance that does the work, not just the discount.', blur: 0 },
];

export const FAQ_HOME = [
  { q: 'Is Vision Trends a franchise or a buying group?', a: `Neither. Vision Trends is a doctor alliance for independent optometrists, with ${'no franchise royalty fees or brand requirements'}. You are your own doctor and an entrepreneur; we help you stay that way.` },
  { q: 'Who owns Vision Trends?', a: 'Vision Trends was founded in 2007 by two optometrists, Dr. Michael Toups and Dr. Douglas Inns (now retired), and is run from The Woodlands, Texas. It does not belong to a lens maker, a vision benefits company or a private equity firm.' },
  { q: 'How much does membership cost?', a: 'Silver is $249 a month, Gold $499 a month and Platinum $749 a month. There are additional membership levels for practices opening from scratch (cold start) and for owners of several locations.' },
  { q: 'What happens in a Free Practice Analysis?', a: 'We’ll take a look at current practice and show you the areas where we can make instant impacts. It costs nothing, and you decide what happens next.' },
  { q: 'Does Vision Trends only work with Texas practices?', a: 'No. The alliance is run from The Woodlands, Texas, and served 360 practice offices in 32 states in 2023.' },
  { q: 'What does lab ownership mean?', a: 'Vision Trends members are eligible to own a share of a private lab, meaning you own your profits and keep your patients happy. Gold membership lists access to lab ownership.' },
];
