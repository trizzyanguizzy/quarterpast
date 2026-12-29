# Quarter Past

The website for Quarter Past, snack and drink machines in Omaha. Live at https://trizzyanguizzy.github.io/quarterpast/

- Change prices, promises, phone, email and social links: `site.config.mjs`
- Change what's in the machines and what it costs: `src/snacks.mjs`
- Change the words: `src/pages.mjs`
- Add photos and videos: `src/media` (read the note in there)
- Remake cards, signs and ads: `python3 print/make.py --phone "(402) 000-0000" --email you@example.com`

Every commit to `main` checks the numbers and publishes the site, usually within a couple of minutes.
To try it on your computer: `node test.mjs && node build.mjs`, then open `_site`.

Before you open: fill in `phone`, `email` and `formEndpoint`, then set `insured: true` once the policy is active and `preLaunch: false`.
