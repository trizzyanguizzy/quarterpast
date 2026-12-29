import { month } from './plan.mjs'; import { byId, PRESETS } from './snacks.mjs'; import { snack, slotBtn, price } from './art.mjs';
const C = window.QP, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const usd = n => '$' + n.toLocaleString('en-US'), q = new URLSearchParams(location.search);
const store = { get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (q.has('slots')) $$('.slot').forEach(s => s.hidden = false);
const menu = $('.menu'); menu?.addEventListener('click', () => { const o = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', o); $('.top').classList.toggle('open', o); });

// The working machine on the home page
const hero = $('.hero-m');
if (hero) { const says = window.QPsays, lcd = hero.querySelector('.lcd'), tray = hero.querySelector('.drop'), line = hero.querySelector('.says'); let letter = '', busy = false;
  const vend = async code => { const b = hero.querySelector(`[data-code=${code}]`); if (!b || busy) return; busy = true; lcd.textContent = `${code}, coming`; const g = hero.querySelector('.glass'), s = b.querySelector('.snack');
    tray.replaceChildren(); line.textContent = '';
    if (!calm) { const f = s.cloneNode(true), a = g.getBoundingClientRect(), r = s.getBoundingClientRect(); Object.assign(f.style, { position: 'absolute', left: r.left - a.left + 'px', top: r.top - a.top + 'px', height: r.height + 'px', width: r.width + 'px', zIndex: 3 }); g.append(f); b.classList.add('out');
      const far = a.bottom - r.top; await f.animate([{ transform: 'none' }, { transform: 'translateY(4px) scale(1.12)', offset: .4, easing: 'cubic-bezier(.5,0,1,.6)' }, { transform: `translateY(${far}px) rotate(38deg) scale(1.12)` }], { duration: 760 }).finished.catch(() => {}); f.remove(); }
    tray.innerHTML = snack(b.dataset.id); if (!calm) tray.firstChild.animate([{ transform: 'translateY(-50px) rotate(20deg)' }, { transform: 'translateY(0) rotate(-20deg)', offset: .6 }, { transform: 'translateY(-7px) rotate(-10deg)', offset: .8 }, { transform: 'translateY(0) rotate(-13deg)' }], 420);
    line.textContent = says[code]; lcd.textContent = 'Go again?'; setTimeout(() => { b.classList.remove('out'); }, 500); busy = false; };
  hero.addEventListener('click', e => { const sl = e.target.closest('.sl'), k = e.target.closest('[data-key]')?.dataset.key; if (sl) { letter = ''; hero.querySelectorAll('.on').forEach(x => x.classList.remove('on')); return vend(sl.dataset.code); } if (!k || busy) return;
    if (/[A-C]/.test(k)) { letter = k; hero.querySelectorAll('.on').forEach(x => x.classList.remove('on')); e.target.classList.add('on'); lcd.textContent = k + ' _'; } else if (letter) { const c = letter + k; letter = ''; hero.querySelectorAll('.on').forEach(x => x.classList.remove('on')); vend(c); } else lcd.textContent = 'Letter first'; }); }

// Price calculator
const calc = $('#calc');
if (calc) { const P = C.plan, run = () => { const n = +$('#people').value, s = +$('#sales').value, r = month(P, n, s); $('#people-o').textContent = n >= 300 ? '300 or more' : n; $('#sales-o').textContent = usd(s);
    $('#r-what').textContent = { no: 'I’d say don’t do it', small: 'One machine, small-team price', free: 'One machine, free to you', pair: 'Two machines, free to you' }[r.kind];
    $('#r-fee').textContent = r.kind === 'no' ? 'Not offered' : usd(r.fee); $('#r-share').textContent = r.kind === 'no' ? 'None' : usd(r.share);
    $('#r-why').textContent = r.kind === 'no' ? `With fewer than ${P.tooFew} people, the food would go stale before it sold. A small fridge and a variety box will treat you better.`
      : r.kind === 'small' && r.fee ? `The fee goes away in any month the machine sells ${usd(P.waive)} or more. You’re ${usd(P.waive - s)} short here.`
      : r.share ? `That’s ${Math.round(P.share * 100)}% of ${usd(s)} after I set aside ${usd(Math.round(r.tax))} for sales tax.`
      : (r.kind === 'small' ? `Sales reached ${usd(P.waive)}, so there’s no fee. ` : '') + `Your ${Math.round(P.share * 100)}% starts in any month with ${usd(P.shareFrom)} or more in sales.`; };
  calc.addEventListener('input', run); calc.addEventListener('submit', e => e.preventDefault()); run(); $('#r-go').addEventListener('click', () => store.set('qp-people', $('#people').value)); }
$$('[data-tag]').forEach(b => b.addEventListener('click', () => { $$('[data-tag]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.rail li').forEach(l => l.classList.toggle('dim', !!b.dataset.tag && !l.dataset.tags.split(' ').includes(b.dataset.tag))); }));

// Fill your own machine
const fill = $('.fill-m');
if (fill) { const all = Object.keys(byId); let rows = Array(20).fill(''), name = '';
  const hash = new URLSearchParams(location.hash.slice(1)), code = hash.get('m'), saved = store.get('qp-machine');
  if (code) { rows = rows.map((_, i) => all[parseInt(code[i], 36)] || ''); rows = rows.map((id, i) => id && byId[id].kind === (i < 12 ? 's' : 'd') ? id : ''); name = (hash.get('n') || '').slice(0, 22); } else if (saved) ({ rows, name } = saved);
  const says = n => n === 20 ? 'Full. I’d eat out of this.' : n === 0 ? 'Empty. Fix that.' : rows.slice(12).every(x => !x) ? 'Chips with nothing to drink. Brave.' : !rows.includes('water') && n > 12 ? 'No water yet?' : n > 14 ? `${20 - n} to go.` : 'Good start.';
  const draw = () => { const n = rows.filter(Boolean).length; fill.querySelectorAll('.sl').forEach((s, i) => { const t = document.createElement('template'); t.innerHTML = slotBtn(s.dataset.code, rows[i], rows[i] ? `Take ${byId[rows[i]].name} out of ${s.dataset.code}` : `${s.dataset.code}, empty`); const focus = document.activeElement === s; s.replaceWith(t.content.firstChild); if (focus) fill.querySelectorAll('.sl')[i].focus(); });
    $('#count').textContent = `${n} of 20`; $('#plate').textContent = name || 'Name me'; $('#fill-says').textContent = says(n); $('#mini').textContent = `${n} of 20. ${says(n)}`; store.set('qp-machine', { rows, name }); };
  $('#mname').value = name; $('#mname').addEventListener('input', e => { name = e.target.value; draw(); });
  fill.addEventListener('click', e => { const s = e.target.closest('.sl'); if (!s) return; rows[[...fill.querySelectorAll('.sl')].indexOf(s)] = ''; draw(); });
  $$('[data-add]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.add, d = byId[id].kind === 'd', i = rows.findIndex((x, i) => !x && (i >= 12) === d); if (i < 0) { $('#fill-says').textContent = `The ${d ? 'drink' : 'snack'} rows are full. Tap one to take it out.`; $('#mini').textContent = $('#fill-says').textContent; return; } rows[i] = id; draw(); const s = fill.querySelectorAll('.sl')[i].querySelector('.snack'); if (!calm) s.animate([{ transform: 'translateY(-26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 220); }));
  $$('[data-preset]').forEach(b => b.addEventListener('click', () => { rows = b.dataset.preset === 'none' ? Array(20).fill('') : [...PRESETS[b.dataset.preset][1]]; draw(); }));
  $('#share').addEventListener('click', async e => { const u = new URL(location.href); u.search = ''; u.hash = 'm=' + rows.map(id => id ? all.indexOf(id).toString(36) : 'z').join('') + (name ? '&n=' + encodeURIComponent(name) : ''); const b = e.currentTarget; try { await navigator.clipboard.writeText(u.href); b.textContent = 'Link copied'; } catch { history.replaceState(null, '', u); b.textContent = 'Copy it from the address bar'; } setTimeout(() => b.textContent = 'Copy a link for coworkers', 2600); });
  $('#send').addEventListener('click', () => store.set('qp-carry', true)); draw(); }

// The letter to the old company
const L = $('#letter');
if (L) { const run = () => { const v = n => L.elements[n].value.trim(), d = v('last') ? new Date(v('last') + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '[last day]';
    $('#l-out').value = `${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}\n\nTo ${v('them') || '[vending company]'}:\n\nThis is our written notice that ${v('us') || '[your business]'} is ending vending service at ${v('at') || '[address]'}. Our last day of service will be ${d}.\n\nPlease write back to confirm that date and tell us when you’ll pick up your equipment. If you believe our agreement requires a different end date, send us a copy of the signed agreement and point us to the section.\n\nPlease don’t renew or extend the agreement.\n\nThank you,\n\n[Your name and title]\n${v('us') || '[your business]'}`; };
  L.addEventListener('input', e => e.target.id !== 'l-out' && run()); L.addEventListener('submit', e => e.preventDefault()); $('#l-copy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#l-out').value); b.textContent = 'Copied'; } catch { $('#l-out').select(); b.textContent = 'Press copy on your keyboard'; } setTimeout(() => b.textContent = 'Copy the letter', 2600); }); run(); }

// Forms
const f = $('form.form');
if (f) { const s = $('.status'), m = store.get('qp-carry') && store.get('qp-machine'), people = store.get('qp-people');
  if (people && f.elements.people) f.elements.people.value = people;
  if (m?.rows?.some(Boolean) && $('#f-filled')) { const t = {}; m.rows.filter(Boolean).forEach(id => t[byId[id].name] = (t[byId[id].name] || 0) + 1); $('#f-filled').value = (m.name ? `“${m.name}”: ` : '') + Object.entries(t).map(([n, c]) => c > 1 ? `${n} x${c}` : n).join(', '); const c = $('.carried'); c.hidden = false; c.textContent = `${m.name || 'Your machine'} came along, with ${m.rows.filter(Boolean).length} rows filled.`; }
  if (q.get('m') && f.elements.machine) f.elements.machine.value = q.get('m').slice(0, 60);
  const money = () => { if (f.elements.problem) $$('.only-money').forEach(e => e.hidden = f.elements.problem.value !== 'It took my money'); }; f.addEventListener('change', money); money();
  const clock = $('#clock'); if (clock) { const h = +new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', hourCycle: 'h23' }).format(new Date()); clock.textContent = `Right now, that means ${h < 12 ? 'today' : 'tomorrow'} by 3:15.`; }
  f.addEventListener('submit', async e => { e.preventDefault(); if (f.elements._gotcha.value) return; const bad = [...f.elements].find(n => n.willValidate && !n.checkValidity());
    if (bad) { s.className = 'status bad'; s.textContent = `Check “${f.querySelector(`label[for=${bad.id}]`).firstChild.textContent.trim()}.” ${bad.validationMessage}`; bad.focus(); return; }
    const d = Object.fromEntries([...new FormData(f)].filter(([n, v]) => v && n !== '_gotcha')), text = Object.entries(d).map(([a, b]) => `${a}: ${b}`).join('\n');
    if (C.formEndpoint) { s.className = 'status'; s.textContent = 'Sending…'; try { const r = await fetch(C.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: f.dataset.subject, ...d }) }); if (!r.ok) throw 0; const p = document.createElement('p'); p.className = 'lead full'; p.textContent = f.dataset.subject === 'Machine help' ? `Got it, ${d.name.split(' ')[0]}. I’m on it.` : `Got it, ${d.name.split(' ')[0]}. I’ll write back within one business day.`; f.replaceChildren(p); if (f.dataset.subject === 'Machine request') { window.fbq?.('track', 'Lead'); window.gtag?.('event', 'generate_lead'); } } catch { s.className = 'status bad'; s.textContent = 'That didn’t send. Your answers are still here, so try again in a minute.'; } }
    else if (C.email) location.href = `mailto:${C.email}?subject=${encodeURIComponent(f.dataset.subject)}&body=${encodeURIComponent(text)}`;
    else { s.className = 'status'; s.textContent = 'Quarter Past isn’t open yet, so nothing was sent.'; if (navigator.clipboard) { const b = Object.assign(document.createElement('button'), { type: 'button', className: 'btn line', textContent: 'Copy my answers' }); b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { b.textContent = 'Couldn’t copy'; } }); s.append(document.createElement('br'), b); } } }); }
