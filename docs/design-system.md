# Design System

Practical visual rules for Shri Mahakal Tours & Travels.

## 1. Brand visual direction

Premium, calm, and timeless. Warm ivory surfaces, deep charcoal type, and restrained maroon/gold accents. Spiritual cues stay subtle — this is a luxury travel brand, not a temple website.

## 2. Color tokens + usage

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#f7f4ef` | Primary page background |
| `--color-bg-secondary` | `#efe9e0` | Alternate section background |
| `--color-surface` | `#fffcf8` | Elevated surfaces (nav solid state, menus) |
| `--color-text` | `#1c1916` | Primary text |
| `--color-text-muted` | `#6f675f` | Labels, supporting copy |
| `--color-text-inverse` | `#f7f4ef` | Text on dark media / dark CTAs |
| `--color-accent` | `#6b1e24` | Maroon accent — CTAs, focus, rare emphasis |
| `--color-highlight` | `#b8975a` | Muted gold — timeline, small highlights |
| `--color-border` | `#e5dfd5` | Dividers / soft edges |
| `--color-overlay` | warm dark translucent | Hero / media overlays |
| `--color-timeline` | gold | Journey spine progress |
| `--color-cta-*` | maroon family | Primary booking actions |

**Use maroon/gold for:** primary CTAs, timeline progress, focus rings, tiny accents.

**Do not use maroon/gold for:** large backgrounds, body text, decorative floods, saffron/temple styling.

## 3. Typography

- Display: **Fraunces** — headlines, years, emotional phrases
- Body: **Manrope** — UI, paragraphs, labels
- Scale: `--text-xs` → `--text-display`
- Prefer fewer weights; let size and whitespace create hierarchy

## 4. Spacing / layout

- Section rhythm: `--section-space`
- Container: `--container-max` (1200px)
- Nav height: `--nav-height` (80px)
- Radius: `--radius-sm` / `--radius-md` / `--radius-pill`
- Shadow: `--shadow-soft` only when needed (scrolled nav)

## 5. Buttons

- **Primary:** maroon background, ivory text (`--color-cta-*`)
- **Secondary:** transparent / outline on current context (hero uses inverse outline)
- Pill radius (`--radius-pill`)
- Clear `:focus-visible` using `--color-focus`

## 6. Cards

**No cards by default.** Prefer typography, whitespace, and imagery. Add a bordered/shadowed container only when interaction clarity requires it.

## 7. Image treatment

- Cinematic, muted, editorial
- Prefer local brand assets over random stock
- Soft contrast; light desaturation is acceptable for story stills
- Always cover + center for full-bleed media

## 8. Animation principles

- Calm and sequential (fade + slight rise)
- Total section intros roughly 1.2–1.8s
- Respect `prefers-reduced-motion`
- Motion supports emotion; it never becomes the show

## 9. Asset checklist (placeholders)

- [ ] Hero cinematic video / sunrise road still
- [ ] Maruti 800 story image
- [ ] Tata Indigo eCS story image
- [ ] Pilgrimage photography set
- [ ] Fleet photography set
- [ ] Family travel photography set
- [ ] Logo (final)

Do not invent unverified business numbers in UI copy.
