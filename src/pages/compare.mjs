// compare.mjs: "Who owns your alliance?" Every competitor fact comes from src/content/compare.json (researched,
// dated, linked). Nothing about a competitor is written by hand here. The client approves the table before launch.
import fs from 'node:fs';
import path from 'node:path';
import { esc, url, icon, confirm, cite, keepDate } from '../lib/html.mjs';
import { head, ctaPair, pageHero, faq, btn, storyCard } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE, LIVE, SRC, STORIES } from '../content/site.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const fmtDate = (d) => { if (!d) return ''; const t = new Date(d.length === 4 ? d + '-07-01T12:00:00Z' : d + 'T12:00:00Z'); return isNaN(t) ? d : d.length === 4 ? d : t.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
const TYPE = { 'lens maker': 'Lens maker', 'eyewear company': 'Eyewear company', 'vision benefits company': 'Vision benefits company', 'private equity': 'Private equity', distributor: 'Distributor', 'doctor-owned': 'Doctor-owned', other: 'Other', unknown: 'Unknown' };

export default function build() {
  const file = path.join(ROOT, 'src/content/compare.json');
  const data = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { rows: [], excluded: [] };
  const rows = (data.rows || []).filter((r) => r.source && r.source.url && r.alliance && !/vision trends/i.test(r.alliance));
  const types = {}; rows.forEach((r) => { types[r.ownerType] = (types[r.ownerType] || 0) + 1; });
  const nonDoctor = rows.filter((r) => ['lens maker', 'eyewear company', 'vision benefits company', 'private equity', 'distributor'].includes(r.ownerType)).length;

  const vt = `<tr class="cmp__vt" data-row><th scope="row"><b>Vision Trends</b><small>Founded 2007</small></th><td>Founded by two optometrists, Dr. Michael Toups and Dr. Douglas Inns; privately owned and run from The Woodlands, Texas</td><td><span class="cmp__type cmp__type--doc">${icon('eye')} Optometrists</span></td><td>2007</td><td>${cite(SRC.vm)}</td></tr>`;
  const body = rows.map((r) => `<tr data-row><th scope="row"><b>${esc(r.alliance)}</b>${r.fees ? `<small>${esc(r.fees)}</small>` : ''}</th><td>${esc(r.owner || '')}${r.quote ? `<q class="cmp__q">${esc(r.quote)}</q>` : ''}</td><td><span class="cmp__type cmp__type--${esc((r.ownerType || 'unknown').replace(/\s+/g, '-'))}">${esc(TYPE[r.ownerType] || r.ownerType || 'Unknown')}</span></td><td>${esc(r.since || '')}</td><td><a class="cite" href="${esc(r.source.url)}" target="_blank" rel="noopener">${esc(r.source.publisher || r.source.title)}${r.source.date ? ', ' + keepDate(esc(fmtDate(r.source.date))) : ''}<span class="sr-only"> (opens in a new tab)</span></a></td></tr>`).join('');

  const FAQ_CMP = [
    { q: 'Why does ownership matter?', a: 'Because an alliance owned by a company that also sells you lenses, sets your reimbursements or needs a return on its investment has interests of its own. Vision Trends was founded by two optometrists and does not belong to a lens maker, a vision benefits company or a private equity firm.' },
    { q: 'Where do these facts come from?', a: `Each row links to the published source it came from, with its date. The table was researched on ${fmtDate(data.researched || '2026-12-01')}.` },
    { q: 'Will Vision Trends approve this table?', a: 'Yes. Every competitor fact is signed off by Vision Trends before launch.', c: 'client approval of each row' },
  ];

  return [{
    path: '/compare/', kind: 'compare', og: 'compare',
    title: 'Compare Optometry Alliances: Who Owns Yours? | Vision Trends',
    description: 'Who owns your optometry alliance? Vision Trends side by side with other alliances and buying groups, every fact dated and linked to its source.',
    crumbs: [['Compare', '/compare/']],
    schema: [faqLd(FAQ_CMP)],
    main: pageHero({ k: 'Compare', h: 'Who owns <em>your alliance?</em>', lede: `Ownership is the clearest difference between alliances. ${rows.length ? `Of the ${rows.length} we could trace to a published source, ${types['lens maker'] || 0} belong to a lens maker and ${types['vision benefits company'] || 0} to a vision benefits company; ${types['doctor-owned'] || 0} are doctor-owned.` : ''} Vision Trends was founded by two optometrists and belongs to none of the others.`, crumbsList: [['Compare', '/compare/']], img: 'lens-blanks', imgAlt: 'Illustration: ophthalmic lens blanks catching a cyan rim of light', ratio: 4 / 3 })
    + `<section class="band band--white cmp" id="table">
      <div class="wrap">${head({ k: 'Into focus', h: 'Row by row, <em>the picture sharpens.</em>', lede: 'Every row is dated and linked to the source it came from. Facts we could not confirm are left out, not guessed.' })}
      <div class="cmp__wrap" data-cmp><table class="cmp__t">
        <caption class="sr-only">Ownership of optometry alliances and buying groups, with sources</caption>
        <thead><tr><th scope="col">Alliance</th><th scope="col">Owner</th><th scope="col">Owner type</th><th scope="col">Since</th><th scope="col">Source</th></tr></thead>
        <tbody>${vt}${body || `<tr data-row><td colspan="5">${confirm('competitor rows pending research and approval')}</td></tr>`}</tbody>
      </table></div>
      <p class="cmp__note">${icon('doc')} Researched ${esc(fmtDate(data.researched || '2026-12-01'))}. Ownership changes: check each source before relying on it. ${confirm('Vision Trends approval of every competitor row')}</p>
      ${(data.excluded || []).length ? `<details class="cmp__ex"><summary>Alliances we checked but could not source (${data.excluded.length})</summary><ul role="list">${data.excluded.map((x) => `<li><b>${esc(x.alliance)}</b>: ${esc(x.reason)}</li>`).join('')}</ul></details>` : ''}
      </div>
    </section>
    <section class="band band--fog band--sheet">
      <div class="wrap svcproof__grid">${head({ k: 'What ownership changes', h: 'You are your own doctor <em>and an entrepreneur.</em>', lede: `${esc(LIVE.noRoyalty)} ${esc(LIVE.ownDoctor)}` })}${storyCard(STORIES[2])}</div>
    </section>
    <section class="band band--white"><div class="wrap faqwrap">${head({ k: 'Questions', h: 'About <em>this comparison.</em>' })}${faq(FAQ_CMP, { id: 'cmp-faq' })}
    <div class="ctaband lenscard">${head({ k: 'One next step', h: 'See what independence <em>is worth to you.</em>', lede: esc(LIVE.fpaP) })}${ctaPair('compare-close')}</div></div></section>`,
  }];
}
