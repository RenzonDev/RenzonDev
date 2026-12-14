# Maintenance

## Editing graphics

All SVGs in `assets/` are generated. Edit `scripts/build-assets.mjs` (text, colors, cards) and run:

```bash
node scripts/build-assets.mjs
```

No dependencies. Check both `hero-dark.svg` and `hero-light.svg` after any change, and keep copy in the cards to two lines.

## Editing text

`README.md` (English) and `README.pt-BR.md` (Portuguese) are kept in sync by hand. Change both.

## Rules for content

- Only list facts you can confirm. Panova features stay described as *in development* until shipped.
- Only list public or explicitly authorized projects. Private repositories (`panova-website`, `flip-workspace`,
  `renzon-bots`, `ticket-transcripts`, the site source) are never linked or copied here.
- Stack: technologies were taken from the portfolio site and the Panova website `package.json`. Python, SQLite,
  Supabase, Electron and Docker were **not** found in those sources and were left out; add them under
  "Technologies I use" or "What I'm exploring" once confirmed.
- No contact data beyond the links already in the README (no email, phone, WhatsApp) without explicit approval.

## Statistics

The profile deliberately relies on GitHub's native contribution graph. To include private work anonymously:
GitHub → avatar menu → Settings → Public profile → *Contributions & activity* → enable
**Include private contributions on my profile**. Repository names stay hidden.

Third-party stats cards (github-readme-stats, streak) were not added: the account has no public repositories yet,
so they would show empty or misleading numbers. Revisit once there are public repos with real activity.

No GitHub Action is included — nothing in the profile needs scheduled regeneration, and the README works without
any external service.

## Recommended profile settings

- **Bio** (≤160 chars): `Technical Founder @ Panova | Software Developer | AI, Product & Creative Technology`
- **Company**: `@` is reserved for GitHub orgs; use `Panova` (or `@panova` if a Panova org is created).
- **Website**: `https://www.renzondev.com.br/perfil/`
- **Social accounts**: LinkedIn `https://www.linkedin.com/in/renzonmaximo/`, and `https://www.panova.tv`
- **Pinned repositories**: pin this profile repository until there are public projects worth pinning.
- **Avatar**: keep the current one.
