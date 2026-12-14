// Generates every SVG in /assets. Dependency-free: run `node scripts/build-assets.mjs`.
// Edit text/colors here, never the generated SVGs by hand.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = (name, svg) => writeFileSync(`${root}assets/${name}`, svg.trim() + '\n');
const b64 = (p) => readFileSync(`${root}${p}`).toString('base64');

const FONT = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif`;
const MONO = `'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', monospace`;

const THEMES = {
  dark: { bg: '#080B0B', surface: '#101415', elev: '#151B1C', border: '#1F2A2A', text: '#F5F7F7', muted: '#6B7C7A', sub: '#A9B6B4', accent: '#00C896', mint: '#9DFFE2', green: '#38E39B', glow: 0.55 },
  light: { bg: '#F6F8F7', surface: '#FFFFFF', elev: '#EEF3F1', border: '#DCE5E2', text: '#0B1211', muted: '#5C6B69', sub: '#3E4C4A', accent: '#008F6B', mint: '#00A37A', green: '#00B386', glow: 0.22 },
};

// ---------- HERO ----------
function hero(mode) {
  const t = THEMES[mode];
  const W = 1280, H = 400;
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
  <title id="t">Renzon Maximo</title>
  <desc id="d">Technical Founder, Software Developer and Product Builder. Building at the intersection of AI, software and entertainment.</desc>
  <defs>
    <radialGradient id="g1" cx="78%" cy="38%" r="55%">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="${t.glow}"/>
      <stop offset="0.45" stop-color="${t.accent}" stop-opacity="${t.glow * 0.25}"/>
      <stop offset="1" stop-color="${t.bg}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="8%" cy="110%" r="45%">
      <stop offset="0" stop-color="${t.mint}" stop-opacity="${t.glow * 0.35}"/>
      <stop offset="1" stop-color="${t.bg}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="line" x1="0" x2="1">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0"/>
      <stop offset="0.5" stop-color="${t.mint}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="name" x1="0" x2="1">
      <stop offset="0" stop-color="${t.text}"/>
      <stop offset="1" stop-color="${mode === 'dark' ? '#CFF7EA' : '#0E3B31'}"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="${t.border}" stroke-width="1" opacity="${mode === 'dark' ? 0.55 : 0.8}"/>
    </pattern>
    <linearGradient id="fade" x1="0" x2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.55" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0.9"/>
    </linearGradient>
    <mask id="gm"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
    <clipPath id="clip"><rect width="${W}" height="${H}" rx="20"/></clipPath>
  </defs>
  <g clip-path="url(#clip)">
    <rect width="${W}" height="${H}" fill="${t.bg}"/>
    <rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#gm)"/>
    <rect width="${W}" height="${H}" fill="url(#g1)"/>
    <rect width="${W}" height="${H}" fill="url(#g2)"/>
    <!-- fluid light lines -->
    <g fill="none" stroke-linecap="round">
      <path d="M560 420 C 760 300, 860 120, 1300 70" stroke="url(#line)" stroke-width="1.4" opacity="0.9"/>
      <path d="M620 430 C 820 320, 930 170, 1300 130" stroke="url(#line)" stroke-width="1" opacity="0.6"/>
      <path d="M690 440 C 880 350, 1000 230, 1300 200" stroke="url(#line)" stroke-width="0.8" opacity="0.4"/>
      <path d="M760 450 C 940 380, 1070 300, 1300 275" stroke="url(#line)" stroke-width="0.6" opacity="0.25"/>
    </g>
    <!-- abstract orbit mark -->
    <g transform="translate(1030 196)" fill="none" stroke="${t.accent}">
      <circle r="118" stroke-opacity="0.18"/>
      <circle r="84" stroke-opacity="0.28" stroke-dasharray="2 6"/>
      <circle r="48" stroke-opacity="0.45"/>
      <circle r="6" fill="${t.mint}" stroke="none"/>
      <circle cx="84" cy="0" r="3.5" fill="${t.accent}" stroke="none"/>
      <circle cx="-34" cy="-111" r="2.5" fill="${t.mint}" stroke="none" opacity="0.8"/>
    </g>
    <!-- content -->
    <g font-family="${FONT}">
      <g transform="translate(80 96)">
        <rect width="10" height="10" rx="2" fill="${t.accent}"/>
        <text x="22" y="9.5" font-family="${MONO}" font-size="13" letter-spacing="3" fill="${t.muted}">GITHUB / RENZONDEV</text>
      </g>
      <text x="76" y="200" font-size="76" font-weight="700" letter-spacing="-2" fill="url(#name)">RENZON MAXIMO</text>
      <text x="80" y="248" font-size="22" font-weight="500" fill="${t.sub}">Technical Founder <tspan fill="${t.accent}">·</tspan> Software Developer <tspan fill="${t.accent}">·</tspan> Product Builder</text>
      <rect x="80" y="282" width="40" height="2" fill="${t.accent}"/>
      <text x="80" y="320" font-size="18" fill="${t.muted}">Building at the intersection of <tspan fill="${t.text}" font-weight="600">AI</tspan>, <tspan fill="${t.text}" font-weight="600">software</tspan> and <tspan fill="${t.text}" font-weight="600">entertainment</tspan>.</text>
    </g>
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="none" stroke="${t.border}"/>
  </g>
</svg>`;
}

// ---------- PROJECT CARDS (self-contained dark surface, readable on both GitHub themes) ----------
const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function card({ index, category: rawCat, title, body: rawBody, status, url, logo, motif }) {
  const category = esc(rawCat), body = rawBody.map(esc);
  const t = THEMES.dark;
  const W = 840, H = 300;
  const lines = body.map((l, i) => `<text x="44" y="${178 + i * 26}" font-size="17" fill="${t.sub}">${l}</text>`).join('');
  const head = logo
    ? `<image x="44" y="88" width="190" height="${Math.round(190 * 416 / 1882)}" href="data:image/png;base64,${logo}" preserveAspectRatio="xMinYMid meet"/>`
    : `<text x="44" y="128" font-size="38" font-weight="700" letter-spacing="-1" fill="${t.text}">${title}</text>`;
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
  <title id="t">${title}</title>
  <desc id="d">${category}. ${body.join(' ')}</desc>
  <defs>
    <radialGradient id="glow" cx="92%" cy="10%" r="70%">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0.32"/>
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="edge" x1="0" x2="1">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0"/>
      <stop offset="0.6" stop-color="${t.mint}" stop-opacity="0.8"/>
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="c"><rect width="${W}" height="${H}" rx="18"/></clipPath>
  </defs>
  <g clip-path="url(#c)" font-family="${FONT}">
    <rect width="${W}" height="${H}" fill="${t.surface}"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <g transform="translate(${W - 150} 120)" fill="none" stroke="${t.accent}">${motif}</g>
    <rect x="0" y="0" width="${W}" height="1.5" fill="url(#edge)"/>
    <text x="44" y="56" font-family="${MONO}" font-size="12.5" letter-spacing="2.5" fill="${t.muted}">${index}  ·  ${esc(rawCat.toUpperCase())}</text>
    ${head}
    ${lines}
    <g transform="translate(44 ${H - 44})" font-size="13.5">
      <rect y="-17" width="${status.length * 7.6 + 30}" height="26" rx="13" fill="${t.elev}" stroke="${t.border}"/>
      <circle cx="14" cy="-4" r="3.5" fill="${t.green}"/>
      <text x="24" y="0.5" fill="${t.sub}">${status}</text>
    </g>
    <text x="${W - 44}" y="${H - 40}" text-anchor="end" font-family="${MONO}" font-size="13.5" fill="${t.accent}">${url} ↗</text>
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="${t.border}"/>
  </g>
</svg>`;
}

const motifs = {
  panova: `<circle r="70" stroke-opacity="0.2"/><circle r="46" stroke-opacity="0.35" stroke-dasharray="2 5"/><path d="M-70 0 A70 70 0 0 1 49.5 -49.5" stroke="#9DFFE2" stroke-opacity="0.8" stroke-width="1.5"/><circle r="5" fill="#9DFFE2" stroke="none"/>`,
  bots: `<rect x="-52" y="-40" width="104" height="80" rx="16" stroke-opacity="0.35"/><circle cx="-18" cy="-2" r="6" fill="#00C896" stroke="none" opacity="0.8"/><circle cx="18" cy="-2" r="6" fill="#00C896" stroke="none" opacity="0.8"/><path d="M-80 0H-52M52 0H80M0 -40V-64" stroke-opacity="0.4" stroke-dasharray="3 4"/><circle cy="-68" r="4" fill="#9DFFE2" stroke="none"/>`,
  portfolio: `<path d="M-60 -40H60V40H-60Z" stroke-opacity="0.3"/><path d="M-60 -22H60" stroke-opacity="0.3"/><circle cx="-48" cy="-31" r="2.5" fill="#00C896" stroke="none"/><circle cx="-39" cy="-31" r="2.5" fill="#00C896" stroke="none" opacity="0.6"/><path d="M-40 -4H10M-40 10H30M-40 24H-4" stroke="#9DFFE2" stroke-opacity="0.6" stroke-width="2" stroke-linecap="round"/>`,
};

// ---------- FOOTER ----------
function footer(mode) {
  const t = THEMES[mode];
  const W = 1280, H = 150;
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t">
  <title id="t">Renzon Maximo — Building products. Solving problems. Creating opportunities.</title>
  <defs>
    <linearGradient id="l" x1="0" x2="1">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0"/>
      <stop offset="0.5" stop-color="${t.accent}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="g" cx="50%" cy="0%" r="40%">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="${t.glow * 0.45}"/>
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="240" y="20" width="800" height="1" fill="url(#l)"/>
  <g font-family="${FONT}" text-anchor="middle">
    <text x="${W / 2}" y="78" font-size="22" font-weight="600" letter-spacing="6" fill="${t.text}">RENZON MAXIMO</text>
    <text x="${W / 2}" y="110" font-size="15" fill="${t.muted}">Building products<tspan fill="${t.accent}">.</tspan>  Solving problems<tspan fill="${t.accent}">.</tspan>  Creating opportunities<tspan fill="${t.accent}">.</tspan></text>
  </g>
</svg>`;
}

for (const m of ['dark', 'light']) {
  out(`hero-${m}.svg`, hero(m));
  out(`footer-${m}.svg`, footer(m));
}

out('panova-project.svg', card({
  index: '01', category: 'AI-Native Media & Entertainment', title: 'Panova',
  logo: b64('assets/brand/panova-wordmark-white.png'),
  body: ['Building technology to help creators turn stories, characters and', 'creative ideas into scalable entertainment experiences.'],
  status: 'Early-stage development', url: 'panova.tv', motif: motifs.panova,
}));
out('renzon-bots-project.svg', card({
  index: '02', category: 'Discord Automation & Community Management', title: 'Renzon Bots',
  body: ['Automation and management tools for Discord communities: administration,', 'support workflows, tickets, logs and FiveM integrations.'],
  status: 'Available as a service', url: 'renzondev.com.br', motif: motifs.bots,
}));
out('portfolio-project.svg', card({
  index: '03', category: 'Software Engineering & Personal Branding', title: 'Personal Portfolio',
  body: ['My professional portfolio and studio site, built with React, Vite and', 'Three.js, available in Portuguese, English and Spanish.'],
  status: 'Live', url: 'renzondev.com.br/perfil', motif: motifs.portfolio,
}));
console.log('assets generated');
