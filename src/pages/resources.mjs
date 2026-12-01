// resources.mjs: on-site library (podcast + Pulse On Your Practice + press) and one page per podcast episode.
import fs from 'node:fs';
import path from 'node:path';
import { esc, url, asset, icon, confirm, cite, ext } from '../lib/html.mjs';
import { head, ctaPair, pageHero, episodeCard, audio, btn } from '../lib/parts.mjs';
import { SITE, PODCAST, SRC } from '../content/site.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const longDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

export default function build() {
  const pages = [];
  const eps = [...PODCAST.episodes].sort((a, b) => b.date.localeCompare(a.date));
  const pulseFile = path.join(ROOT, 'audit/data/pulse-videos.json');
  const pulse = fs.existsSync(pulseFile) ? JSON.parse(fs.readFileSync(pulseFile, 'utf8')) : { videos: [] };
  const clean = (t) => t.replace(/\.(m4v|mp4|mov)$/i, '').replace(/,\s*bright$/i, '').replace(/^POYP\s*[:-]\s*/i, '').trim();
  const allVids = (pulse.videos || []).filter((v) => v.url && v.title);
  const videos = allVids.slice(0, 9).map((v) => ({ ...v, title: clean(v.title), date: v.date ? new Date(v.date + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '' }));

  pages.push({
    path: '/resources/', kind: 'resources', og: 'resources',
    title: 'Resources for Independent Optometrists | Vision Trends',
    description: 'The No Fear, No Limits podcast with Dr. Richard Kattouf, Pulse On Your Practice videos and press about Vision Trends, the doctor alliance for independent optometrists.',
    crumbs: [['Resources', '/resources/']],
    schema: [{ '@type': 'PodcastSeries', name: PODCAST.name, url: SITE.podcastHome, author: { '@id': SITE.origin + '/#org' } }],
    main: pageHero({ k: 'Resources', h: 'Practice management, <em>in focus.</em>', lede: 'The No Fear, No Limits podcast, the Pulse On Your Practice video series and press about Vision Trends, gathered in one place.', crumbsList: [['Resources', '/resources/']], img: 'trial-lens-kit', imgAlt: 'Illustration: an open trial lens kit with rows of round lenses', ratio: 4 / 3,
      actions: `<div class="ctas"><a class="btn btn--primary" href="#podcast">${icon('mic')} The podcast</a><a class="btn btn--ghost btn--light" href="#pulse">${icon('play')} Pulse On Your Practice</a></div>` })
    + `<section class="band band--white" id="podcast"><div class="wrap">
      ${head({ k: 'Podcast', h: 'No Fear, <em>No Limits.</em>', lede: `Hosted by ${esc(PODCAST.host)}, introduced on the show as ${esc(PODCAST.hostRole)}. ${eps.length} episodes so far.` })}
      <div class="eps">${eps.map((e) => episodeCard(e, { feature: e.founders })).join('')}</div>
      <p class="small">${ext(SITE.podcastHome, 'Subscribe on Podbean')} · Transcripts ${confirm('none are published yet')}</p>
    </div></section>
    <section class="band band--navy band--sheet" id="pulse"><div class="wrap">
      ${head({ k: 'Video', h: 'Pulse On <em>Your Practice.</em>', lede: `Vision Trends’ video series on Vimeo: ${allVids.length} videos since ${allVids.length ? new Date(allVids[allVids.length - 1].date + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''}. The old site linked it as a “blog”; here it is called what it is. The newest nine:`, light: true })}
      ${videos.length ? `<div class="vids">${videos.map((v) => `<a class="vid lensglass" href="${esc(v.url)}" target="_blank" rel="noopener" data-track="video_play" data-video-title="${esc(v.title)}">${icon('play')}<span><b>${esc(v.title)}</b>${v.date ? `<small>${esc(v.date)}${v.duration ? ' · ' + esc(v.duration) : ''}</small>` : ''}</span>${icon('arrow-ne')}<span class="sr-only"> (opens Vimeo in a new tab)</span></a>`).join('')}</div>` : ''}
      <p>${ext(SITE.pulse, `All ${allVids.length || ''} videos on Vimeo`, 'btn btn--primary')}</p>
      ${videos.length ? '' : `<p class="small light">${confirm('episode list and summaries to host on this page')}</p>`}
    </div></section>
    <section class="band band--white" id="press"><div class="wrap">
      ${head({ k: 'Press', h: 'Vision Trends <em>in the trade press.</em>' })}
      <a class="press lenscard" href="${SRC.vm.url}" target="_blank" rel="noopener" data-tilt><p class="kicker">Vision Monday · 26 Feb 2023</p><h3>Vision Trends: Supporting Independent ECPs and Their Patients</h3><p>How two optometrists founded an alliance “to protect the success of independent optometry, first and foremost,” and how it took on the two pain points Dr. Toups says practices face year in and year out: stagnant insurance reimbursements and hiring and keeping staff.</p><span class="svc__more">Read the article ${icon('arrow-ne')}</span><span class="sr-only"> (opens in a new tab)</span></a>
      <div class="ctaband lenscard">${head({ k: 'One next step', h: 'Turn listening <em>into numbers.</em>', lede: 'A Free Practice Analysis shows you the areas where Vision Trends can make instant impacts.' })}${ctaPair('resources-close')}</div>
    </div></section>`,
  });

  for (const e of eps) {
    const p = `/resources/podcast/${e.slug}/`;
    const others = eps.filter((x) => x.slug !== e.slug);
    pages.push({
      path: p, kind: 'episode', og: 'podcast', ogType: 'article',
      title: `${e.title} | Vision Trends`,
      description: e.notes.slice(0, 155).replace(/\s\S*$/, '') + '.',
      crumbs: [['Resources', '/resources/'], [e.guest, p]],
      schema: [{ '@type': 'PodcastEpisode', name: e.title, datePublished: e.date, timeRequired: `PT${e.min}M`, url: SITE.origin + p, description: e.notes, associatedMedia: { '@type': 'AudioObject', contentUrl: e.audio, encodingFormat: 'audio/mpeg' }, partOfSeries: { '@type': 'PodcastSeries', name: PODCAST.name, url: SITE.podcastHome } }],
      main: `<section class="phero phero--navy phero--ep" data-hero><div class="phero__bg"><span class="phero__scrim"></span><span class="phero__beam"></span></div>
        <div class="wrap phero__in">
          <nav class="crumbs" aria-label="Breadcrumb"><ol role="list"><li><a href="${url('/')}">Home</a></li><li><a href="${url('/resources/')}">Resources</a></li><li aria-current="page">${esc(e.guest)}</li></ol></nav>
          <div class="ep-hero">
            <div class="ep-hero__art" aria-hidden="true">${icon('mic')}<span>No Fear,<br>No Limits</span></div>
            <div data-focus><p class="kicker">No Fear, No Limits · ${longDate(e.date)} · ${e.min} min</p><h1 class="h1">${esc(e.guest)}</h1><p class="lede">${esc(e.notes)}</p>${audio(e)}<p class="small light">${ext(e.link, 'Listen on Podbean')}</p></div>
          </div>
        </div></section>
        <section class="band band--white"><div class="wrap">
          ${head({ k: 'Transcript', h: 'Read along.' })}<p>${confirm('episode transcript and a short summary in Vision Trends’ words')}</p>
          ${head({ k: 'More episodes', h: 'Keep <em>listening.</em>' })}<div class="eps eps--3">${others.map((o) => episodeCard(o)).join('')}</div>
          <div class="ctaband lenscard">${head({ k: 'One next step', h: 'Put it to work <em>in your practice.</em>', lede: 'A Free Practice Analysis shows you the areas where Vision Trends can make instant impacts.' })}${ctaPair('episode-close')}</div>
        </div></section>`,
    });
  }
  return pages;
}
