# Pitch notes: Vision Trends redesign (1 December 2026)

## Kept exactly (word for word from www.vtrends.us, captured 1 Dec 2026)
- The three tiers and every listed benefit: Silver $249/mo (9 items), Gold $499/mo (10), Platinum $749/mo (13), each
  with its fit line ("Entry-level membership for entry-level practices", "Best for medium-sized practices", "High
  Volume practices") and headline; the line about additional cold-start and multi-location levels.
- The three testimonials (Scott Ryf, OD, Eye Trends - Memorial; Jane Strong, OD, Strong Vision Center; Brett Howell,
  OD, Eyecare of Catoosa Hills), the home intro and its five points, the four "Vision Trends Means More" pillars, the
  "Membership Means:" list and "NO FRANCHISE ROYALTY FEES or BRAND REQUIREMENTS", the About paragraphs, the team and
  titles, the four solution blurbs, the vendor directory (125 logo placements, 108 vendors, 17 categories), the
  address, phone, Member Sign In (members.vtrends.us), Insurance Billing Remote Support, Facebook, the podcast and
  Pulse On Your Practice.
- Real photography: the 9 team headshots, the 3 event photos and the logo files, unaltered.

## New (original copy; every fact traced to vtrends.us, the brand book, Vision Monday 26 Feb 2023, the podcast feed,
## Census/CBP/NPI or the operator's brief)
Our Story (eye-exam timeline + the founders' episode), Membership & Pricing with a side-by-side table and the phoropter
chooser, Cold-start and Multi-location, Free Practice Analysis (two steps) + thank-you, Services hub + 10 service pages
(what it is, who it is for, what each tier includes, how it works, FAQ, CTA), Compare, Member Stories, Vendors
directory + Become a vendor partner, Refer a Colleague, VT Cares, Events & Community, Resources (+ 4 episode pages),
Contact, Privacy, Terms (drafts), the national directory, Texas, Montgomery County and Conroe, a site map and a 404.

## Compare: what the sources support
12 alliances traced to a published source (`src/content/compare.json`, researched 1 Dec 2026): 4 belong to
EssilorLuxottica (Vision Source, Opti-Port, PERC, ADO Practice Solutions), 2 to VSP Vision (PECAA, Healthy Eyes
Advantage), 3 to other owners (IDOC: Investors Management Corp.; CECOP USA: CECOP; Acquios: its advisor-partners),
1 unknown (The Eye Consortium), 2 doctor-owned (IOP Network, I Care Co-op). No alliance was confirmed as private-equity
owned, so the site says "half answer to a lens maker or a vision plan", not "most belong to ... private equity".
Every row needs the client's approval before launch.

## Questions for Vision Trends (106 markers on the site, 59 distinct; each reads [CONFIRM WITH CLIENT])
- **Brand:** exact "family owned" wording; logo vector files; short team bios; titles for Crystal Patterson and Jackie
  Pelkey; which events the three event photos come from.
- **Proof:** the basis of "an average 20%-30% increase in insurance receivables"; Vision Monday (2023) said "more than
  120 vendor partners" while the site says 100+; permission, city, tier and photo for the three quoted doctors; Eye
  Trends Clear Lake's testimonial; the list of the 32 member states (so the map can light them).
- **Tiers:** what Basic, Enhanced and Total rebates mean; Access to Lab Ownership (share structure, cost, terms; does
  Platinum include it?); which meeting costs the reimbursement covers; the membership agreement (term, cancellation,
  rebate payment, tier changes); the cold-start and multi-location levels (names, prices, inclusions).
- **Services:** which tiers include practice sales and acquisition, business insurance and staff training; whether
  Silver and Gold can buy a valuation; the card processor and what "AI Integration with EHR" does; the buy-in lender;
  accounting software; VT Cares eligibility, giving method and tax status; referral reward; exhibitor packages.
- **Operations:** office hours; how fast the Free Practice Analysis call happens; next event dates and local markets;
  podcast transcripts; approved Privacy and Terms text; GTM container id, form endpoint, Turnstile key, booking URL.

## Live-site defects found during capture (fixed in the rebuild)
- Footer links Insurance, Financial, Ophthalmic Lab, Learning and Privacy Policy all point to "#"; so do the five
  vendor logos on the home page and "Speak With Us" on About.
- The contact form (HubSpot form 1be68eb7) redirects to http://www.google.com after submitting, and the Free Practice
  Analysis form has no phone field.
- "LEARN MORE" buttons are email links, one to hscultz@vtrends.us (apparently misspelled; Holly Schultz is the
  Insurance Solutions Director) and "Learn More about Vision Trends" to a personal address.
- "Pulse On Your Practice Blog" opens a Vimeo showcase (75 videos); several titles are raw file names.
- HubSpot template pages are live (blog, blog/all, blog/topic/insider with a 2017 "Sample - How To Post"; two
  "VT Sample Blog" pages); /blog/author/richard-kattouf-o-d-d-o-s returns 404.
- Home title is "visiontrends" with an empty meta description and three H1s; every internal link carries ?hsLang=en-us.
- jQuery 1.7.1 is loaded; the footer credits "Powered by Atlas - a B2B SaaS HubSpot theme".
- Vendor page: "Please pardon our mess!" note, an empty "Financial Wellness" category, Vision Trends' own logo listed
  under Real Estate & Store Design, and 42 of 127 images without alt text.
- Services are called both "VT Exclusives" (nav) and "Solutions" (footer, page).
- Insurance Billing Remote Support is served over plain http.

## Imagery and spend
Dr. Toups' headshot exists on vtrends.us only at 469x313 px, so it was upscaled 4x with AuraSR (super-resolution only,
no retouching; the white studio ground restored). Please send the original photo file for launch.
Higgsfield had 0 credits on 1 Dec 2026 (free plan), so all generation ran on fal: FLUX1.1 [pro] Ultra stills,
BiRefNet cut-outs, Kling 2.1 Pro for the hero loop; USD 3.50 in total. Stills ship at the render's full resolution
(WebP quality 90-92) with smaller sizes for phones. Known limits, worth a regeneration round if the client picks this
direction: the slit-lamp and front-desk scenes show sharp faces (illustrations, never captioned as members); the
training scene had two pseudo-text marks painted out; the exam-room chair is an office-style chair; the lens edger is
stylised; the card terminal reads as a generic handheld; the hero loop (shown on tablets) moves only its light.
