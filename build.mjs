// node build.mjs  ->  writes the finished site to _site
import fs from 'node:fs'; import path from 'node:path';
import cfg from './site.config.mjs'; import * as art from './src/art.mjs'; import { pages } from './src/pages.mjs';
const out = '_site'; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out + '/media', { recursive: true });
fs.cpSync('src/assets', out + '/assets', { recursive: true });
for (const f of ['style.css', 'app.js', 'plan.mjs', 'snacks.mjs', 'art.mjs']) fs.copyFileSync('src/' + f, `${out}/assets/${f}`);
const media = {}; for (const f of fs.existsSync('src/media') ? fs.readdirSync('src/media') : []) {
  const { name, ext } = path.parse(f), e = ext.toLowerCase(); if (!name || name.startsWith('.') || name === 'README') continue;
  if (!cfg.slots[name]) console.warn(`media: "${f}" does not match a slot name in site.config.mjs, skipped`);
  else if (!['.jpg', '.jpeg', '.png', '.webp', '.mp4'].includes(e)) console.warn(`media: "${f}" must be jpg, png, webp or mp4, skipped`);
  else { fs.copyFileSync('src/media/' + f, `${out}/media/${f}`); media[name] = f; } }
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const ver = Date.now().toString(36), base = new URL(cfg.url).pathname.replace(/\/?$/, '/');
const note = id => `<div class="slot" hidden><strong>${id}</strong><span>${esc(cfg.slots[id])}</span></div>`;
const slot = (id, { alt = '', fallback = '' } = {}) => { const f = media[id];
  if (f?.toLowerCase().endsWith('.mp4')) return `<figure class="media video"><video controls playsinline preload="metadata" src="media/${f}#t=0.1"></video></figure>`;
  if (f) return `<figure class="media"><img src="media/${f}" alt="${esc(alt)}" loading="lazy"></figure>`;
  return fallback + note(id); };
const tel = cfg.phone && `<a href="tel:${cfg.phone.replace(/[^\d+]/g, '')}">${cfg.phone}</a>`, mail = cfg.email && `<a href="mailto:${cfg.email}">${cfg.email}</a>`;
const nav = [['how', 'How it works'], ['pricing', 'Prices'], ['promises', 'Promises'], ['fill', 'Fill a machine'], ['story', 'About Tristan'], ['help', 'Lost money?']];
const more = [['places', 'Where machines go'], ['switch', 'Switch companies'], ['agreement', 'The one-page agreement'], ['faq', 'Questions'], ['ask', 'Ask for a machine'], ['terms', 'Terms and privacy']];
const social = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['tiktok', 'TikTok'], ['youtube', 'YouTube'], ['googleReviews', 'Google reviews']].filter(([k]) => cfg[k]);
const biz = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: cfg.name, url: cfg.url, description: 'Snack and drink vending machines for workplaces around Omaha, Nebraska.', areaServed: cfg.places, address: { '@type': 'PostalAddress', addressLocality: 'Omaha', addressRegion: 'NE', addressCountry: 'US' }, ...(cfg.phone && { telephone: cfg.phone }), ...(cfg.email && { email: cfg.email }), sameAs: social.map(([k]) => cfg[k]) };
const track = (cfg.googleTag ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${cfg.googleTag}"></script><script>window.dataLayer=[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${cfg.googleTag}')</script>` : '') + (cfg.metaPixel ? `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${cfg.metaPixel}');fbq('track','PageView')</script>` : '');
const data = { plan: cfg.plan, formEndpoint: cfg.formEndpoint, email: cfg.email };
const link = id => ([h, t]) => `<a href="${h}.html"${h === id ? ' aria-current="page"' : ''}>${t}</a>`;
const shell = (id, p) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${id === '404' ? `<base href="${base}">` : ''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${cfg.preLaunch || p.noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${cfg.url}/${id === 'index' ? '' : id + '.html'}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${cfg.url}/assets/share.png"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#CFE8DF">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="assets/icon-180.png"><link rel="preload" href="assets/lilita.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="assets/style.css?${ver}"><script type="application/ld+json">${JSON.stringify(biz).replace(/</g, '\\u003c')}</script>${p.head || ''}${track}</head>
<body class="p-${id}"><a class="skip" href="#main">Skip to the page</a>${cfg.preLaunch ? `<p class="soon">${cfg.openingLine}</p>` : ''}
<header class="top"><div class="wrap"><a class="brand" href="index.html">${art.mark()}<span>${esc(cfg.name)}</span></a><button class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${nav.map(link(id)).join('')}<a class="btn" href="ask.html"${id === 'ask' ? ' aria-current="page"' : ''}>Ask for a machine</a></nav></div></header>
<main id="main">${p.body}</main>
<footer><div class="wrap"><div><a class="brand" href="index.html">${art.mark()}<span>${esc(cfg.name)}</span></a><p>Snack and drink machines for workplaces around Omaha, Nebraska.</p>${tel || mail ? `<p>${[tel, mail].filter(Boolean).join('<br>')}</p>` : ''}${social.length ? `<p>${social.map(([k, t]) => `<a href="${esc(cfg[k])}">${t}</a>`).join(' &nbsp; ')}</p>` : ''}</div><nav aria-label="Main pages">${nav.map(link(id)).join('')}</nav><nav aria-label="More pages">${more.map(link(id)).join('')}</nav></div></footer>
<script>window.QP=${JSON.stringify(data).replace(/</g, '\\u003c')}</script><script type="module" src="assets/app.js?${ver}"></script></body></html>`;
const all = pages({ cfg, art, slot, media, esc, tel, mail });
for (const [id, p] of Object.entries(all)) fs.writeFileSync(`${out}/${id}.html`, shell(id, p));
fs.writeFileSync(out + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${cfg.url}/sitemap.xml\n`);
fs.writeFileSync(out + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(all).filter(k => !all[k].noindex).map(k => `<url><loc>${cfg.url}/${k === 'index' ? '' : k + '.html'}</loc></url>`).join('')}</urlset>`);
console.log('built', Object.keys(all).length, 'pages;', Object.keys(media).length, 'of', Object.keys(cfg.slots).length, 'photo/video slots filled');
