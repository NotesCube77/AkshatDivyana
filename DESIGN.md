---
name: "7 Months With Divyana"
description: "A bright florals-first keepsake in ink and dusty plum, travelled along one drawn route."
colors:
  bg-primary: "#fdfbfd"
  bg-card: "rgba(255, 255, 255, 0.45)"
  text-main: "#1c191d"
  text-muted: "#524652"
  accent-color: "#7d5a78"
  accent-text: "#573c55"
  on-accent: "#fdfbfd"
  surface-border: "rgba(255, 255, 255, 0.7)"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(3.6rem, 11vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.9
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.26em"
  hand:
    fontFamily: "Caveat, cursive"
    fontSize: "1.5rem"
    fontWeight: 400
rounded:
  sm: "4px"
  md: "12px"
  lg: "16px"
  pill: "999px"
  circle: "50%"
spacing:
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "7": "28px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "14": "56px"
  "20": "80px"
  "24": "96px"
  "28": "112px"
  "32": "128px"
  "36": "144px"
  "40": "160px"
components:
  button-primary:
    backgroundColor: "{colors.accent-color}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent-color}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-outline:
    textColor: "{colors.accent-text}"
    borderColor: "{colors.accent-color}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-outline-hover:
    backgroundColor: "{colors.accent-color}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  envelope-letter:
    backgroundColor: "#fbf3e2"
    textColor: "{colors.text-main}"
    typography: "{typography.body}"
    rounded: "18px"
    padding: "32px"
  envelope-burgundy:
    backgroundColor: "#5c0c19"
    textColor: "{colors.on-accent}"
    typography: "{typography.hand}"
    rounded: "16px"
  envelope-seal:
    backgroundColor: "#d6a75f"
    textColor: "#5a3510"
    typography: "{typography.hand}"
    rounded: "wax"
  button-icon:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.text-main}"
    borderColor: "{colors.surface-border}"
    rounded: "{rounded.circle}"
    size: "44px"
  button-close:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.text-main}"
    borderColor: "{colors.surface-border}"
    rounded: "{rounded.circle}"
    size: "40px"
  memory-pill:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.text-main}"
    borderColor: "{colors.surface-border}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "18px 22px"
    width: "224px"
  card:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.text-main}"
    borderColor: "{colors.surface-border}"
    rounded: "{rounded.lg}"
    padding: "28px"
  photo-frame:
    backgroundColor: "{colors.bg-card}"
    borderColor: "rgba(255, 255, 255, 0.82)"
    rounded: "{rounded.sm}"
---

# Design System: 7 Months With Divyana

## Overview

**Creative North Star: "The Light Glass Traced Route"**

This is a private anniversary keepsake built as one continuous traced journey, not a stack of letters. The pastel floral photograph is the atmosphere: fixed, covered, centred, and shown at full natural brightness with no tint, veil, blur, or dark layer above it. Deep charcoal ink type, muted slate-plum secondary copy, and one dusty-plum accent sit on translucent white glass, so the page feels open and personal on a phone or laptop. The seven months live on a pinned horizontal route; opening a pill is the reward for following it.

The material language is deliberate: frosted white pills float along the drawn line, real photographs wear translucent white mats, and chapters without a saved photo get designed ghost cells instead of borrowed images. Gloock carries the display lines, Manrope the reading copy, and Caveat the private asides. Small letter-spaced labels, white hairlines, and a static word rail make the open floral field feel curated rather than empty. The old cream-paper letter layout and the earlier dark Sage & Moss world are evidence, not templates.

All copy and the four JPEGs are author-supplied: the images in `public/memories/` were extracted from data URIs embedded in the original `Divyana_7_Month_Anniversary_Fixed_Button.html` (memory-1 from the Month 2 caption; memory-2/3/4 from the Month 6 caption). Decorative hearts and romantic emoji markers were replaced with quiet dots and stars; the story copy itself is intact. Type comes from Google Fonts — Gloock, Manrope, and Caveat — loaded in `index.html`. The global background is `Florals Jpg Vol1 4.jpg`, kept at its exact filename in `public/`. Sound is opt-in and motion has a reduced path, so the keepsake stays gentle on repeat visits.

**Key Characteristics:**
- One continuous scroll-scrubbed route instead of seven stacked cards.
- Three distinct type voices: Gloock display, Manrope reading copy, Caveat marginalia.
- Frosted white glass pills, cards, and photo mats over an un-tinted, fixed floral field.
- Honest ghost cells for the five months with no saved photograph.
- One dusty-plum accent for guidance and deliberate emphasis; no second hue competes with it.

## Colors

The palette is Ink & Bloom: an untouched floral photograph, translucent white glass surfaces, deep charcoal ink, muted slate-plum, and a single dusty-plum accent. Nothing is darkened to make text readable; contrast comes from ink type over light glass and the naturally pale areas of the image.

### Committed variables
- **Soft Paper White** (`--bg-primary: #fdfbfd`): The page fallback behind the fixed photograph, `color-scheme: light`, scrollbar track, and the contrast partner for plum text. It is never painted as a full-screen veil over the image.
- **White Glass** (`--bg-card: rgba(255, 255, 255, 0.45)`): Translucent surfaces for month pills, highlight cards, Swiper slides, the memory dialog, photo mats, the floating waveform droplet, the finale letter sheet, and the liquid-glass wordmark footer card. The finale has no page-wide bar; only the burgundy envelope is locally painted.
- **Deep Charcoal Ink** (`--text-main: #1c191d`): Every heading, body paragraph, caption, and icon that must read clearly on glass.
- **Dusty Plum** (`--accent-color: #7d5a78`): The drawn route, borders, active indicators, focus ring, text selection, and button outlines. Filled accents resolve to `--on-accent: #fdfbfd`.
- **Slate Plum** (`--text-muted: #524652`): Secondary captions, subheadings, and quiet micro-copy.

### Derived tones
- **Accent Ink** (`--accent-text: #573c55`): The same plum as a *text* colour on small labels over the image, darkened one step to hold contrast without changing the accent hue.
- **Glass Edge** (`--edge-light: rgba(255, 255, 255, 0.7)`): The hairline border shared by cards, pills, ghost controls, and the player.
- **Ink Shadow** (`--shadow-deep: rgba(28, 25, 29, 0.14)`): Broad, soft depth under glass surfaces; offset shadows carry the elevation, not dark scrims.
- Scrollbar thumb is dusty plum `#7d5a78`, deepening to `#684967` on hover.

There is no `body::before` tint, no gradient overlay, and no opacity layer above the photograph. Hairlines are white at 70% or ink at 12–18% alpha; the hero rail now sits on its own small glass pill instead of a shared hairline class.

**The One Accent Rule.** Dusty plum belongs to guidance, interaction, and deliberate emphasis. It never becomes a large background field, and no second hue competes with it.

## Typography

**Display Font:** Gloock (with Georgia, serif)
**Body Font:** Manrope (with ui-sans-serif, system-ui, sans-serif)
**Hand Font:** Caveat (with cursive)

**Character:** A high-contrast editorial serif does the public-facing declarations, a neutral geometric sans does the reading, and an informal handwriting face carries the private asides. The pairing feels composed but personal — a kept letter rather than a marketing page.

### Hierarchy
- **Display** (Gloock 400, `clamp(3.6rem, 11vw, 6rem)`, 0.95 leading, -0.045em tracking): The hero "7 Months", split into individually animated characters. Section headings use the same face at 2.25rem, rising to 3rem at the `sm` breakpoint.
- **Headline** (Gloock 400, 2.25rem → 3rem, 1.05 leading, -0.03em tracking): Section titles such as "To My Divyana", "The little archive", and "Happy 7 Months, Divyana".
- **Title** (Gloock 400, 1.5rem → 2rem, 1.15 leading, -0.03em tracking): Chapter and highlight-card names, including dialog titles; oversized chapter numerals use the same face with -0.05em tracking.
- **Body** (Manrope 400, 0.9375–1.125rem, 1.7–1.9 leading, 38–68ch measures): Letter paragraphs, month copy, and captions. Reading copy is deliberately narrow and generously led; ink at reduced alpha softens secondary paragraphs.
- **Label** (Manrope 600, 0.6875rem, uppercase, 0.2–0.34em tracking): Vertical "OUR LITTLE STORY" rail, date, kicker lines, "open memory" hints, and footer. These sit in slate plum or accent ink.
- **Hand** (Caveat 400, 1.5–2.25rem): Private notes — "for you, Divyana", "read slowly ·", "— Yours", "we keep finding our way back ·", archive caption, and ghost-cell prompts — in accent ink or deep ink.

**The Three-Voice Rule.** Gloock declares, Manrope explains, Caveat whispers. Never replace a handwritten aside with either of the other two faces.

**The Wide-Tracking Rule.** Small caps are 11px, uppercase, semibold, and tracked at least 0.2em; wider 0.26–0.34em is used for rails and dates. Sentence-case text never wears this treatment.

## Layout

`body` is edge-to-edge with `overflow-x: hidden`; a single fixed `#floral-backdrop` sibling layer paints `Florals Jpg Vol1 4.jpg` covered, centred, and at its original brightness, with no tint layer between it and the content. That layer is deliberately outside `<main>` so `simple-liquid-glass` can sample it as a non-ancestor backdrop for WebGL refraction. Content sections are centered with `max-w-6xl` (1152px) and horizontal padding that steps from 24px (`px-6`) to 48px at `sm` (640px) to 80px at `lg` (1024px). Section vertical padding runs from 96px to 160px, so the page breathes between dense interactive moments; the footer is a thick floating `max-w-[1120px]` liquid-glass card with `w-[calc(100%_-_4rem)]`, `mx-auto`, `mb-6`, 28px corners, `py-16 px-12` padding, a stacked Manrope `7` at 120px/900 with `months` in accent ink `#573c55`, Caveat dedication, a 72px black `PIYUSH PATEL` forced onto its own line, and an 11px, 0.26em-tracked metadata row. Its glass forces `effectMode="svg"` with LiquidGL optics and `feDisplacementMap`, zero blur/frost, and the fixed floral layer as the refraction source.

The hero owns a full `100svh` flex column: the handwritten note and vertical rail at top, "7 Months" centered at up to 6rem, the intro line and date/CTA at lower right, a hidden-until-`sm` handwritten seal with a quiet star, and a bordered word rail plus "scroll to walk the line ↓" at the bottom. The letter section uses a `0.85fr / 1.15fr` two-column grid at `lg` with an 80px gutter; highlights use `1.35fr / 1fr`; the finale is one centered, narrow column. Each multi-column section collapses to a single stacked column below `lg`.

The journey is the exception: at full motion a GSAP ScrollTrigger pins a `100svh` stage and scrubs one timeline across a 2400-unit-wide SVG (1800px on screens under 640px) with seven stops at x = 160, 500, 840, 1180, 1520, 1860, 2200. The scrub distance is measured from the travel needed to bring Chapter 7 fully into view, not a guessed viewport multiple, and `invalidateOnRefresh` restores that measurement after resize. Translation and route drawing share the same timeline, so the last pill lands exactly as the pin releases instead of snapping back early. The large "01 / 07" counter follows the same scroll progress. A decorative 12-item month rail is pinned to the right edge only in the full-motion path.

Under `prefers-reduced-motion`, the journey section drops its pinned height, becomes a `min-h-[80svh]` column, and the track sits in a sideways scroll tray with the route fully drawn and no horizontal scroll-scrub. At `max-width: 640px`, month pills shrink to 190 × 88px with 14px/16px padding and 38px number badges. Swiper's card deck is 270 × 370px, rising to 330 × 460px at `sm`.

## Elevation & Depth

This is a hybrid: depth is pooled ink shadow over translucent white glass on the open floral image, with no numbered elevation ramp. The hero CTA, seven month pills, floating skiper25 waveform droplet, finale letter sheet, and footer card use `simple-liquid-glass` interactive surfaces for genuine refraction and quiet click ripples; the footer explicitly forces SVG displacement with no `blur()` or `feGaussianBlur`. Cards, dialogs, and photo mats stay lightweight CSS glass with white/70% borders. Shadows are offset and softly blurred; the photograph stays crisp and unblurred. There are no dark cards and no Material-style elevation steps.

### Shadow Vocabulary
- **Soft shadow** (`box-shadow: 0 24px 70px rgba(28, 25, 29, 0.14)`): The feature highlight card and the memory dialog panel.
- **Floating pill** (`box-shadow: 0 12px 28px rgba(28, 25, 29, 0.12)`): Month pills as they ride the route.
- **Photo mat** (`box-shadow: 0 20px 55px rgba(28, 25, 29, 0.16)`): Real photographs in their translucent white five-border mats.
- **Archive slide** (`box-shadow: 0 20px 55px rgba(28, 25, 29, 0.16)`): Cards in the Swiper deck.
- **Route glow** (`filter: drop-shadow(0 0 10px rgba(125, 90, 120, 0.28))`): The live plum highlight; the always-visible connecting route underneath is plum at 38%.

**The Pooled-Light Rule.** Depth comes from offset ink halos, white hairlines, and translucent glass over the untouched floral field. Never stack dark cards or paint a tint over the photograph to imply hierarchy.

## Shapes

The recurring silhouette is the pill: 999px radius actions, month markers, and the floating waveform droplet; 50% circular number badges and icon buttons. Cards and dialogs use 16px rounded corners with 1px white/70% borders; empty-memory cells use 12px with a dashed plum/42% stroke. Real photo mats are the one sharp-cornered motif: a 5px translucent white border with a 4px radius. The ghost cells add two deliberately cropped plum ellipses (130px and 88px) to make absence look designed. Focus is a 2px plum outline offset by 4px; scrollbar thumb is a 999px plum pill. Decorative marks are quiet dots (`·`) and stars (`✦`), never hearts.

**The Five-Border Rule.** Real photos wear a 5px translucent white mat with 4px corners; chapters without a photo get a 12px dashed ghost cell with plum rings. Never substitute an image the author did not supply.

**The Rounded Action Rule.** Actions and month markers are pills or circles; structural containers are 16px rounded with a hairline white border.

## Components

### Buttons
- **Shape:** Pill (999px) for text actions; circle (50%) for icon controls.
- **Primary:** The floating skiper25 control is a 56px circular clear-glass droplet with five deep-ink waveform bars. Pressing it toggles the song; the bars run a staggered spring loop while playing and settle at 4px when paused. The thin ink indicator line and `music` / `Tum Ho Toh` label sit 36px above it and crossfade away as the droplet merges into the footer, and `aria-pressed`/`aria-label` switch between Play and Pause.
- **Outline:** The hero "Begin the seven months ↓" CTA is a 280 × 52px `simple-liquid-glass` pill with a plum gradient edge and deep-ink text that shifts to accent ink on hover; it refracts the floral layer beneath it. The finale has no separate text button; tapping the envelope opens the letter.
- **Ghost:** Carousel arrows and the dialog close are 44px/40px circles with a white/70% border over white/45% glass and ink icons. Hover shifts border and icon to plum. All buttons take the global 2px plum focus ring.
- **Transition:** `transition-colors` (background, border, and color) with no bounce; the only transform on a control is the dialog play-button's `scale-105` on hover.

### Month Pills
- **Shape / surface:** 224 × 104px `simple-liquid-glass` capsules (190 × 88px below 640px), sized by inline CSS vars and refracting the shared floral backdrop. A white/78% glass-gradient border marks inactive months; the focused month switches to plum/88%. The floating-pill shadow supplies depth; no opaque white ground is painted on top of the refraction.
- **Contents:** A 46px circular number badge with a plum/45% border and Caveat 22px numeral, a 14px semibold ink month label, an 11px 0.2em-tracked slate-plum "open memory" line, and a 17px `ArrowUpRight`, all inside a transparent full-size button.
- **States:** Hover/focus-within raises the shell 7px, nudges the arrow 3px up/right in plum, and tints the number badge with plum/10%. The focused month carries `.is-open` with a deeper plum halo. Click ripples are generated by `LiquidGlassInteractive` and stay reduced-motion aware.

### Cards / Containers
- **Corner Style:** 16px (`rounded-2xl`) with a 1px white/70% border.
- **Background:** White glass (`rgba(255, 255, 255, 0.45)`); the feature highlight card also carries the soft shadow.
- **Internal Padding:** 28px, rising to 36px at `sm`; the feature card uses 28px horizontal padding with 32px bottom padding.
- **Contents:** 11px plum kicker, Gloock titles, Manrope body at 15px with 1.8 leading and a 46–52ch measure, and Caveat signatures that slide 4px on feature-card hover.

### Memory Dialog
- **Style:** Fixed `inset-0`, `z-50` grid with a white/50% scrim and `backdrop-blur-md`; panel is `max-w-4xl`, `max-h-[92svh]`, 16px rounded, white/70% border, white/70% glass ground, and soft shadow.
- **Layout:** One column on phones, two columns from `sm`; a pale white/30% image well (min 230px / 460px) and a scrollable ink-text side with 28px / 40px padding.
- **Behavior:** Enter/exit fades and lifts 34px with a 0.97 scale over 0.42s; Escape closes, Tab is trapped inside, body scroll locks while open, and focus returns to the trigger. Photos appear in a one- or two-column grid of 4:3 translucent mats; empty chapters show the ghost cell instead.

### Photo & Journal Cells
- **Photo frame:** 5px translucent white mat, 4px radius, white/40% backing, `object-fit: cover`; featured memory uses a 16/10 aspect ratio with a -1° tilt.
- **Ghost cell:** 180px minimum height, dashed plum/42% border, 12px radius, plum-tinted radial wash, oversized ink/55% chapter number, Caveat "a little space for this memory", and an 11px "photo to be added ·" label.
- **Archive:** Swiper `effect="cards"`, 3200ms autoplay with pause-on-hover, keyboard navigation, rewind, and external 44px circle arrows. Autoplay is disabled under reduced motion.

### Signature: The Journey Route
- A 2.5px plum/38% path is always visible beneath a 4px plum highlight with round caps, round joins, seven 5px node dots, and a 10px plum glow. The Bézier control points are authored in a 2400-unit field and scaled to the live track width, so each curve ends exactly at its pill centre on desktop and mobile. One GSAP timeline maps `scrollWidth - clientWidth` to horizontal translation and a real-length dash reveal, with `scrub: true` and `invalidateOnRefresh`; the 01/07 counter and right-side chapter rail follow the same progress through Chapter 7. Under reduced motion the line is fully drawn, translation is zero, and the same pills live in a horizontal scroll tray.

### Letter Reveal
- A 300vh track pins the letter in a 100svh sticky panel. `useScroll` on the outer section (`start start → end end`) feeds a `useSpring`; the panel holds at the top of the viewport while all 93 words resolve in reading order, finishing at 85% progress so the last colour lands before the pin releases.
- Each word interpolates from slate-plum `#524652` to ink `#1c191d` with a 7px lift. Accents are deliberate, not cyclic: `Divyana`, `seven`, `months`, `memories`, and `story` resolve to accent ink `#573c55` so 15–17px body words clear contrast on the open image. Short phrases taken from the letter are distributed down the pinned track so it reads in static captures.
- Every word keeps a normal text space so the 68ch measure and 1.9 leading stay intact. Under reduced motion the track collapses to a normal-height section with no sticky panel, both ends of each interpolation are the target colour, and the lift is zero — the letter is fully coloured without scroll. All scroll-reveal surfaces in the page start at 0.9 opacity so content stays legible if IntersectionObserver never fires.

### Finale & Audio
- The finale is transparent — no white/translucent bar crosses the floral field. A tactile burgundy envelope sits directly on the photograph, textured from `9e0face257730c18c7393077eefa081e.jpg` with deep fold shadows and a centred metallic gold wax seal. A fixed 620px stage with `mt-20` never changes height; inside it a carrier glides down as the seal fades/lifts, the triangular flap folds back in 3D on a spring, and the front pocket eases down. The letter is a 22px-radius `simple-liquid-glass` sheet with white/45% glass and a white/70% rim; anchored 220px above the stage floor, it sits 7–20px clear of the envelope mouth, then rises and unfolds from `scaleY: 0.34` to `1` with `transformOrigin: bottom`, carrying deep charcoal ink `#1c191d` straight from the untouched floral backdrop. On close the phase machine first slides the sheet straight down behind the pocket, then folds the flap, restores the seal, and only then lets the carrier settle back up — no layout snap at any point. `aria-controls`/`aria-expanded` remain on the envelope button and `aria-live="polite"` on the letter.
- The old "Our Song" block is removed. The skiper25 player starts as a bottom-centred 56px `simple-liquid-glass` droplet with five deep-ink equalizer bars and a thin ink indicator line plus label 36px above it. As the footer enters the last viewport, a scroll-linked Motion spring with a layout wrapper tucks the droplet into the footer's top-right glass edge and crossfades the label away; no layout shifts occur, and reduced motion keeps the droplet centred. Bars loop smoothly only while playing and settle flat when paused; the droplet refracts the shared floral backdrop and adds a soft water-drop ripple on press. It drives the original opt-in YouTube source through a hidden iframe; no audio starts without a Play click.

### Navigation
- There is no persistent nav. The hero glass CTA links to `#journey`; archive arrows, the dialog close, and the floating song droplet are the only other controls. The footer card carries "kind gift to Akshat and Divyana", the exact credit "Website built and designed by PIYUSH PATEL" with its 72px black name on a new line, and the original metadata line. Every footer text node is `#1c191d` over white/45% glass. The capsule's `mb-6` and `<main>`'s `pb-28` seat it near the page bottom; the droplet merges into its top-right edge before the final scroll position, and reduced motion keeps the separate droplet clear.

## Do's and Don'ts

### Do:
- **Do** leave `Florals Jpg Vol1 4.jpg` fully un-tinted, unblurred, and undarkened; the image supplies the atmosphere.
- **Do** reserve dusty plum for the route, borders, selection, focus ring, primary actions, and deliberate letter emphasis.
- **Do** use accent ink (`#573c55`) rather than the raw accent for small plum text over the image, so it clears 4.5:1.
- **Do** give real photographs a 5px translucent white mat with 4px corners and the `0 20px 55px rgba(28, 25, 29, 0.16)` halo.
- **Do** use the designed dashed ghost cell with plum rings for any month without a saved photo.
- **Do** keep the song behind an explicit Play click and let the floating pill remain reachable at every scroll position.
- **Do** check `useReducedMotion()` at every animated surface: zero the transforms, disable autoplay, and swap the pinned route for the sideways tray.
- **Do** use quiet dots and stars for decoration, not hearts or romantic emoji.

### Don't:
- **Don't** add a `body::before` tint, gradient veil, dark scrim, opacity layer, or blur above the photograph.
- **Don't** use dark forest or charcoal surfaces such as `#141916` or `#1e2621`; glass is always translucent white with ink text.
- **Don't** replace Caveat handwriting with Gloock or Manrope; the private notes are a separate voice.
- **Don't** use neon, rose, gold, or a second accent hue; every surface and accent comes from the Ink & Bloom variables.
- **Don't** turn the full-motion journey into vertical cards — vertical scroll becomes horizontal travel along one line.
- **Don't** autoplay the song or keep scroll-scrubbed motion under `prefers-reduced-motion`.
- **Don't** add photographs beyond the four author-supplied JPEGs, and don't republish the direction contract in browser-delivered files.
