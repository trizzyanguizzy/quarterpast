// Every drawing on the site: the coin mark, the snacks and the machine.
import { byId } from './snacks.mjs';
const r = n => Math.round(n * 100) / 100;
export const mark = (o = {}) => { const { rim = '#10352E', face = '#FFD25E', slice = '#C22138' } = o;
  const ticks = [0, 90, 180, 270].map(a => `<path d="M32 11.5v5" transform="rotate(${a} 32 32)"/>`).join('');
  return `<svg class="mark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="${rim}" stroke-width="5" stroke-dasharray="2.6 1.955"/><circle cx="32" cy="32" r="26.5" fill="${face}" stroke="${rim}" stroke-width="3"/><path d="M32 32V9.500A22.5 22.5 0 0 1 54.5 32Z" fill="${slice}"/><g stroke="${rim}" stroke-width="3" stroke-linecap="round">${ticks}</g><path d="M32 32H49M32 32l9.500 1.300" stroke="${rim}" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="3.600" fill="${rim}"/></svg>`; };
const motif = { // drawn around 0,0, about 16 wide
  chip: c => `<ellipse rx="9" ry="6.500" fill="${c}" transform="rotate(-18)"/><path d="M-5 1q5-5 10-2" fill="none" stroke="#0003" stroke-width="1.500"/>`,
  flame: c => `<path d="M0-9c1 5 7 6 7 12a7 7 0 0 1-14 0c0-3 2-4 3-7 1 2 2 2 2 3 2-2 2-5 2-8z" fill="${c}"/>`,
  tri: c => `<path d="M0-8 9 7H-9z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`,
  twist: c => `<path d="M-3 7C-14-2-6-9 0-1 6-9 14-2 3 7M-6 3Q0-3 6 3" fill="none" stroke="${c}" stroke-width="2.800" stroke-linecap="round"/>`,
  pop: c => `<g fill="${c}"><circle cx="-4" cy="-3" r="4.500"/><circle cx="4" cy="-4" r="4.500"/><circle cx="5" cy="4" r="4.500"/><circle cx="-4" cy="5" r="4.500"/></g><circle r="2.500" fill="#FFD25E"/>`,
  square: c => `<rect x="-7" y="-7" width="14" height="14" rx="2.500" fill="${c}"/><g fill="#0003"><circle cx="-3" cy="-3" r="1.100"/><circle cx="3" cy="-3" r="1.100"/><circle cx="-3" cy="3" r="1.100"/><circle cx="3" cy="3" r="1.100"/></g>`,
  mix: c => `<circle cx="-5" cy="-3" r="4" fill="${c}"/><circle cx="5" cy="-4" r="3" fill="#C22138"/><ellipse cx="4" cy="5" rx="5" ry="3" fill="#B87333"/><circle cx="-4" cy="6" r="2.500" fill="#5B2C6F"/>`,
  nut: c => `<path d="M0-9c7 5 8 13 0 18-8-5-7-13 0-18z" fill="${c}"/><path d="M0-5v10M-3-2v6M3-2v6" stroke="#0003" stroke-width="1.200"/>`,
  strip: c => `<g fill="${c}"><rect x="-9" y="-6" width="18" height="4.500" rx="2" transform="rotate(-8)"/><rect x="-9" y="1" width="18" height="4.500" rx="2" transform="rotate(-8)"/></g>`,
  bolt: c => `<path d="M2-10-7 2h5l-3 9L8-2H2z" fill="${c}"/>`,
  cookie: c => `<circle r="8.500" fill="${c}"/><g fill="#4A2411"><circle cx="-3" cy="-3" r="1.500"/><circle cx="3" cy="-1" r="1.500"/><circle cx="-1" cy="4" r="1.500"/></g>`,
  berry: c => `<circle cx="-4" cy="1" r="4.500" fill="${c}"/><circle cx="4" cy="2" r="4.500" fill="${c}"/><circle cy="-5" r="4.500" fill="${c}"/>`,
  leaf: c => `<path d="M-8 5C-8-5 0-8 9-7 9 3 2 8-8 5zM-8 5 4-3" fill="${c}" stroke="#0002"/>`,
  drop: c => `<path d="M0-9c5 6 7 8 7 11A7 7 0 0 1-7 2c0-3 2-5 7-11z" fill="${c}"/>`,
  fizz: c => `<g fill="${c}"><circle cx="-4" cy="5" r="4.500"/><circle cx="5" cy="1" r="3.200"/><circle cx="-3" cy="-6" r="2.600"/><circle cx="5" cy="-9" r="1.800"/></g>`,
  lemon: c => `<circle r="8" fill="${c}"/><path d="M0-6V6M-5-3 5 3M-5 3 5-3" stroke="#0002" stroke-width="1.500"/>`,
  bean: c => `<ellipse rx="6" ry="8.500" fill="${c}" transform="rotate(28)"/><path d="M3-7Q-2 0-3 7" fill="none" stroke="#7A4B2A" stroke-width="1.800"/>`,
};
const zig = (y, a, x0, x1, n) => { let s = ''; const w = (x1 - x0) / n; for (let i = 0; i < n; i++) s += `L${r(x0 + w * (i + .5))} ${y + a}L${r(x0 + w * (i + 1))} ${y}`; return s; };
const shape = {
  bag: (a, b, m) => `<path d="M8 9${zig(9, -3, 8, 52, 8)}Q48 40 52 71${zig(71, 3, 52, 8, 8)}Q12 40 8 9z" fill="${a}"/><path d="M9 15H51M9.500 65.500H50.500" stroke="#0002" stroke-width="1.500"/><path d="M13 20q3 18 0 40" stroke="#fff6" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(31 41) scale(1.350)">${m(b)}</g>`,
  bar: (a, b, m) => `<path d="M17 7${zig(7, -3, 17, 43, 5)}V73${zig(73, 3, 43, 17, 5)}z" fill="${a}"/><path d="M17 13H43M17 67H43" stroke="#fff4" stroke-width="1.500"/><rect x="17" y="24" width="26" height="32" fill="${b}" opacity=".18"/><g transform="translate(30 40) scale(1.150)">${m(b)}</g>`,
  pack: (a, b, m) => `<rect x="10" y="22" width="40" height="52" rx="3" fill="${a}"/><path d="M10 28H50M10 68H50" stroke="#fff5" stroke-width="1.500"/><g transform="translate(22 41)">${m(b)}</g><g transform="translate(37 52)">${m(b)}</g>`,
  gum: (a, b, m) => `<rect x="16" y="34" width="28" height="40" rx="3" fill="${a}"/><path d="M16 42H44" stroke="#fff8" stroke-width="2"/><path d="M20 34v-5h6v5M27 34v-7h6v7M34 34v-4h6v4" fill="#DDE5E8"/><g transform="translate(30 58)">${m(b)}</g>`,
  can: (a, b, m) => `<path d="M17 20 20 15H40L43 20V69L40 74H20L17 69z" fill="${a}"/><path d="M20 15H40L43 20H17zM17 69H43L40 74H20z" fill="#B9C4C8"/><g transform="translate(30 45) scale(1.080)">${m(b)}</g><path d="M21 24V65" stroke="#fff6" stroke-width="3" stroke-linecap="round"/>`,
  tall: (a, b, m) => `<path d="M18 8 21 4H39L42 8V70L39 74H21L18 70z" fill="${a}"/><path d="M21 4H39L42 8H18zM18 70H42L39 74H21z" fill="#B9C4C8"/><g transform="translate(30 38) scale(1.250)">${m(b)}</g><path d="M22 13V65" stroke="#fff4" stroke-width="2.500" stroke-linecap="round"/>`,
  bottle: (a, b, m) => `<rect x="25" y="3" width="10" height="7" rx="1.500" fill="${b}"/><path d="M26 10H34V16Q43 21 43 30V70Q43 74 39 74H21Q17 74 17 70V30Q17 21 26 16z" fill="${a}"/><rect x="17" y="36" width="26" height="22" fill="#fff" opacity=".9"/><g transform="translate(30 47) scale(.95)">${m(b === '#F6E5CE' ? '#7A4B2A' : b)}</g><path d="M21 28V33M21 61V69" stroke="#fff9" stroke-width="3" stroke-linecap="round"/>`,
};
export const snack = id => { const [k, a, b, m] = byId[id].art; return `<svg class="snack" viewBox="0 0 60 80" aria-hidden="true">${shape[k](a, b, motif[m])}</svg>`; };
export const price = n => '$' + n.toFixed(2);
// One slot. In the hero it is a button that drops the snack, in the builder it takes the snack out.
export const slotBtn = (code, id, label = '') => `<button type="button" class="sl${id ? '' : ' empty'}" data-code="${code}"${id ? ` data-id="${id}"` : ''} aria-label="${label || (id ? `${code}, ${byId[id].name}, ${price(byId[id].price)}` : `${code}, empty`)}"><span class="coil"></span>${id ? snack(id) : ''}<span class="tag"><b>${code}</b>${id ? price(byId[id].price) : ''}</span></button>`;
export const machine = ({ rows, cls = '', name = 'Quarter Past', panel = '', tray = '', label = '' }) => `<div class="mach ${cls}" role="group" aria-label="${label}"><div class="crown">${mark()}<span class="plate">${name}</span></div><div class="mid"><div class="glass">${rows.map((row, i) => `<div class="shelf">${row.map((id, j) => slotBtn('ABCDEFG'[i] + (j + 1), id)).join('')}</div>`).join('')}</div><div class="side">${panel}</div></div><div class="tray">${tray}</div><div class="feet"></div></div>`;
export const still = (ids, cls = '') => `<div class="row-snacks ${cls}" aria-hidden="true">${ids.map(snack).join('')}</div>`;
