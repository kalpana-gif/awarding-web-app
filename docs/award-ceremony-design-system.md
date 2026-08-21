# Awards Platform — Visual Design System

## Design direction

The interface is dark-first, cinematic and deliberately restrained. It uses an obsidian canvas, brushed-gold moments of emphasis and violet ambient light. Motion is subtle, optional and never carries essential information.

The production UI remains content-safe: until the organisers approve programme data, it displays preview states rather than invented winners, dates, sponsors, media or event claims.

## Colour modes

- **Dark (default):** `#0B0C10` canvas, `#14161D` surfaces and white/mist text. Gold and violet provide controlled contrast.
- **Light — Aurora ceremony:** `#FCFAFC` canvas with blush-to-lilac (`#FBEAF3` → `#E8DCF8`) hero atmosphere, `#F5EEF8` surfaces and plum-ink text. Violet carries primary actions; champagne gold remains a controlled prestige accent. The footer and selected editorial sections remain obsidian to preserve ceremony contrast.
- The header control persists a visitor choice in `localStorage`. New visitors start in light mode; the inline theme bootstrap prevents a visible colour-mode flash on load.

## Tailwind tokens

| Purpose | Token | Value | Typical utility |
| --- | --- | --- | --- |
| Main canvas | `ink` | `#0B0C10` | `bg-ink` |
| Elevated surface | `surface` | `#14161D` | `bg-surface` |
| Fine border | `line` | `#2E3440` | `border-line` |
| Prestige accent | `citron` | `#F3C623` | `bg-citron`, `text-citron` |
| Secondary gold | `gold` | `#E5B869` | `text-gold` |
| Ambient colour | `violet` | `#6C5CE7` | `border-violet`, `bg-violet` |
| Body text | `mist` | `#A0AABB` | `text-mist` |
| Live/status cue | `live` | `#00F5D4` | `bg-live` |

Tokens are defined in `tailwind.config.ts`. Shared visual effects—including `glass-panel`, `surface-card`, `ambient-violet` and `gold-gradient`—are in `app/globals.css`.

## Typography

- Display: Georgia/serif fallback at a compact negative tracking value. It is reserved for H1/H2 and key editorial statements.
- UI and body: system sans-serif stack for quick loading and legibility.
- Eyebrows: 11px, uppercase, 0.16em tracking.
- Body: 14–18px with 1.5–1.75 line-height.

The gold text gradient is restricted to a single emphasis word or a small display treatment; it is never used for body copy or controls.

## Component rules

### Navigation

- Dark translucent surface with `backdrop-blur-xl`.
- One clear primary action and visible keyboard focus treatment.
- Mobile navigation remains native, labelled and keyboard-operable.

### Glass panels and cards

```html
<article class="glass-panel rounded-none p-6 sm:p-8">
  …
</article>
```

Use `glass-panel` only where content overlays atmosphere or imagery. Use `surface-card` for grid cards. Keep card borders low contrast (`line`) until hover/focus, when a gold emphasis can be added.

### Buttons

- Primary: `bg-citron text-ink`.
- Secondary: `border border-paper/35 text-paper` on dark surfaces.
- Never use a colour-only status; pair it with an accessible text label.

### Hero

The hero combines a compact editorial heading with a CSS-native fluid trophy form and radial violet/gold ambient gradients. The form is decorative and therefore carries no semantic content. It respects `prefers-reduced-motion`.

### Countdown and livestream states

Once verified event data exists, a countdown can use `font-mono` numerals and a `bg-live` status dot. It must derive dates and state from the central event record. Until then, the UI shows the current preview status rather than a fabricated timer or stream.

## Accessibility and quality

- Minimum AA contrast for text and interactive states.
- Gold is an accent, not the only indication of status.
- Focus has a visible 3px outline.
- Decorative visual effects are excluded from the accessibility tree.
- Motion is disabled under `prefers-reduced-motion`.
- Interface components use real links, buttons, labels, landmarks and a skip link.
