---
name: Nephia — The Instrument
description: A portfolio set as a recital programme on ivory stock: ebony ink, one brass accent, staff lines, and a keyboard you can play.
colors:
  paper: "#f4f0e6"
  sheet: "#faf7ef"
  ink: "#14120f"
  ink-soft: "#6b6558"
  rule: "#d6cfc0"
  key: "#ffffff"
  accent: "#b08d57"
  accent-deep: "#8f6f3f"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(3.5rem, 10vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1.02
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Plex Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.13em"
components:
  entry-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "0px"
    borderBottom: "1.5px solid {colors.accent-deep}"
  stamp:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.accent-deep}"
    rounded: "0px"
    padding: "0.32rem 0.58rem"
---

# Design System: Nephia — The Instrument

## Overview

**Creative North Star: "The Instrument"**

The portfolio is a recital programme printed on ivory stock, performed by an instrument you can actually touch. The page pairs an editorial printed sheet — warm ivory ground, ebony ink, one brass accent used only for state and focus — with a real grand piano rendered in 3D behind it, and a working keyboard in the hero.

The motif is balanced, not costume. Piano and classical-music cues appear as **structure and rhythm**, never as decoration: staff lines divide sections, keyboard strips act as rules, notation glyphs (♪) mark the margin. The wording stays plain — Work, Skills, About, Contact — so a first-time visitor never needs music vocabulary.

**Key Characteristics:**
- Ivory ground, ebony ink, a single brass accent for state/focus only.
- Staff lines and keyboard strips as structural dividers, not ornament.
- A hand-built 3D grand piano + floating notation as an ambient layer.
- An opt-in, accessible, Web-Audio keyboard in the hero.
- One authored motion language (anime.js), reduced-motion safe.

## Colors

An ivory paper ground with ebony ink, a single brass secondary reserved for state and focus.

### Primary
- **Ebony** (#14120f): every heading, name, value, and strong rule. The page's voice.
- **Brass Deep** (#8f6f3f): state and interaction only — the stamp, link underline, focus ring, pressed keys.

### Secondary
- **Brass** (#b08d57): metal in the 3D scene and the static keyboard strip; hover fills.

### Neutral
- **Ivory Paper** (#f4f0e6): page ground and sticky header.
- **Sheet Light** (#faf7ef): lighter surface behind figures.
- **Rule Hairline** (#d6cfc0): hairlines, staff lines, dividers.
- **Ink Soft** (#6b6558): captions, summaries, secondary data.
- **Key White** (#ffffff): the keyboard's white keys.

### Named Rules
**The Brass-for-State Rule.** Ebony speaks; brass marks state and focus only. Brass is never prose emphasis and never a large fill.

## Typography

**Display Font:** Instrument Serif (self-hosted, normal + italic)
**Body Font:** Archivo (self-hosted variable)
**Label/Mono Font:** IBM Plex Mono (400/700, self-hosted)

**Character:** A classical serif carries the person and the section titles; a technical grotesk carries prose; a mono carries recorded data. The serif is the recital, the mono is the programme notes.

### Hierarchy
- **Display** (Instrument Serif, clamp 3.5–7rem, 0.88): the name, once, at the top.
- **Headline** (Instrument Serif, clamp 2–3rem, 0.95): section openers.
- **Title** (Instrument Serif, 1.9rem): project titles.
- **Body** (Archivo, 15px, 1.6): prose, held to 46–62ch.
- **Label** (Plex Mono, 11px, 0.13em, uppercase): every recorded fact.

### Named Rules
**The Recorded-Fact Rule.** If it is data — a year, an index, a stack, a caption — it is mono and uppercase. If it is written prose, it is serif or grotesk. Never mix the two voices inside one line.

## Layout

A single 1180px column with 20/32px gutters. Sections open with a 1.5px ink rule and a figure in the margin; entries run full width and divide on a 12-column grid (4 written / 8 evidence on desktop; stacked on mobile). Vertical rhythm is generous above an opener and tight inside an entry.

## Elevation & Depth

No flattened UI shadows. Depth belongs to the 3D scene (a real perspective camera and lighting) and to the one contact shadow on the stamp. Cards, buttons and rules are flat.

## Shapes

Square throughout — no border radius on links, figures or stamps. The only recurring non-square gesture is a fractional rotation (±0.4–0.6deg) on figures, the small misalignment of a hand-placed photograph.

## Components

### Buttons
- Actions are underlined mono text (`entry-link`), not filled buttons.
- **Primary:** mono 11px uppercase, ink text, 1.5px brass bottom border.
- **Hover / Focus:** fills brass-deep, inverts text to paper; focus is a 2px brass outline at 3px offset.

### Cards / Containers
- **Corner:** square. **Background:** none at rest; a hovered figure straightens. **Border:** 1px hairline. **Shadow:** none.

### Navigation
Sticky 56px ivory bar with a hairline that appears only after scrolling. Links are 11px mono uppercase. Mobile replaces the row with a "Contents" disclosure (Escape closes and returns focus; the panel always exists in the DOM so `aria-controls` is valid).

### Signature: The Keyboard
A real, playable two-octave keyboard in the hero. White and black keys are DOM buttons with `aria-label="Play C4"`, arrow-key focus movement, Enter/Space to play, and a brass "Enable sound" toggle that unlocks a lazy Web Audio synth on first interaction. Silent until the visitor opts in.

### Signature: The 3D Piano
A hand-built grand piano (pure three.js primitives — no drei) with floating notation, an open lid, brass trim and pedals. It drifts with scroll, follows the pointer, and can be dragged to rotate. It is `aria-hidden`, freezes under `prefers-reduced-motion`, and is code-split so it never blocks first paint.

## Do's and Don'ts

### Do:
- **Do** use staff lines and keyboard strips as structural dividers.
- **Do** keep every entry's facts in a ruled metadata band (Year, Stack).
- **Do** caption every figure in mono with its figure number.
- **Do** keep body measure between 46ch and 62ch.

### Don't:
- **Don't** use music jargon in navigation — the labels stay plain.
- **Don't** use brass for prose emphasis or as a large fill.
- **Don't** animate anything on scroll except the one-time staff draw-in.
- **Don't** autoplay audio; sound is opt-in only.
- **Don't** introduce a second display serif or a second mono.
