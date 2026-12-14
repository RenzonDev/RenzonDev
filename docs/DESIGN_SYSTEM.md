# Design system — RenzonDev profile

Minimal, cinematic, technical. Dark first, with a light counterpart for every full-width graphic.

## Color

| Token | Dark | Light | Use |
| :-- | :-- | :-- | :-- |
| Background | `#080B0B` | `#F6F8F7` | Hero / footer canvas |
| Surface | `#101415` | `#FFFFFF` | Cards, badges |
| Elevated | `#151B1C` | `#EEF3F1` | Pills, status chips |
| Border | `#1F2A2A` | `#DCE5E2` | Hairlines, grid |
| Emerald (accent) | `#00C896` | `#008F6B` | Dots, dividers, links |
| Mint | `#9DFFE2` | `#00A37A` | Highlights, light lines |
| Primary green | `#38E39B` | `#00B386` | Status indicator |
| Text | `#F5F7F7` | `#0B1211` | Headings |
| Muted | `#6B7C7A` | `#5C6B69` | Labels, captions |

Green is used as light, not fill: gradients fade to transparent, glows stay under ~55% opacity. No neon.

## Type

SVGs rendered through `<img>` cannot load web fonts, so all graphics use the system stack
(`-apple-system, Segoe UI, Inter, Helvetica, Arial`) and a mono stack for labels. Uppercase mono with wide tracking
marks metadata (`01 · CATEGORY`); bold tight-tracked sans marks names.

## Components

- **Hero** (`hero-{dark,light}.svg`, 1280×400): grid fading in from the right, emerald radial glow, four fluid light lines, orbit mark.
- **Project card** (`*-project.svg`, 840×300): always dark surface so it reads on both GitHub themes; index + category, title or official wordmark, two lines of copy, status pill, URL.
- **Footer** (`footer-{dark,light}.svg`, 1280×150): centered signature with a fading hairline.
- **Badges**: shields.io `flat-square`, label `#080B0B`, message `#101415`, mint logo. Only for contact links.

## Brand rules

- Renzon Maximo is the primary brand; Panova appears only in its own card, using the **official wordmark**
  (`assets/brand/`, copied from the Panova site, resized, never redrawn).
- No emojis as visual devices. No badge walls.
