# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One audience, and it is deliberately small: people already close to Nephia — friends, peers, and contacts who arrive by a direct link rather than by search. They are not evaluating a stranger's résumé in a hiring funnel and they are not shopping for a contractor; they arrive already inclined to look. Their job is to see what he has been building, form a current impression of his work, and find a way to reach him.

Recruiters, freelance clients, and cold traffic are not the target and should not reshape decisions.

## Product Purpose

A personal portfolio for Nephia, a front-end engineer. It exists as the canonical link he can hand to someone: a single page that shows his shipped work and gives a way to contact him. Success is a visitor who scrolls the whole page, opens at least one live project, and leaves with an accurate sense of his range and a working way to reach him.

## Positioning

The proof is runnable, not depicted. Every portfolio piece links to a working live build *and* its public source, so a visitor can use the actual product instead of reading about it. Anything shown here has to survive being clicked.

## Operating Context

- Deployed as a static site to GitHub Pages; `.github/workflows/deploy.yml` builds and publishes on every push to `master`.
- All editable copy and project data live in one file, `src/content.js`; that is the place content changes, not the components.
- Read on both phone and desktop, usually via a shared link rather than a search result.
- A 3D grand-piano scene runs behind the page as an ambient layer; a playable keyboard sits in the hero. Audio is opt-in — the page is silent until the visitor enables sound.
- Motion is authored with anime.js and is fully disabled under `prefers-reduced-motion`.

## Capabilities and Constraints

- One scrolling page with five sections: Hero, Work, Skills, About, Contact.
- Five projects shipped so far — Rice Kanban, Habit Tracker, Kasir, Glasscraft, NEPlaylist — each with a live URL and a source URL.
- **The project list is expected to grow.** The Work section is a body of ongoing work, not a fixed set of five.
- Contact is currently three channels in `content.js`: WhatsApp, Discord, Instagram. The primary "Get in touch" CTA is not yet wired to an email address.
- No backend, no accounts, no analytics, no forms. Nothing here can store or transmit visitor data.
- Bio copy is deliberately open: the intro, the drives line, the Hero fact table, and the experience timeline are still bracketed placeholders that Nephia writes himself.

## Brand Commitments

- The name is **Nephia**; the site introduces him as a front-end engineer.
- The tagline is fixed copy: "Building precise, fast, human interfaces." It is the site's claim and its filter — any project shown should plausibly match it.
- His voice is plain and quiet; he does not oversell.

## Evidence on Hand

- Five real projects with live deployments and public repositories (see `src/content.js`), each summarized in one factual line.
- A portrait at `public/assets/portrait.jpeg`, and five project screenshots at `public/assets/project-1.png` … `project-5.png`.
- An Instagram handle, `@nnabilicious`, already linked.

Absences that future work must not fabricate: no testimonials, no client names, no employer history, no years of experience, no metrics, no press, and no email address. Where those would go, the site carries an honest placeholder instead.

## Product Principles

1. **Show work that can be used.** A project earns its place by being live and clickable, not by being described well.
2. **Stay honest about what is unfinished.** Bracketed placeholders are preferable to invented bio, history, or numbers.
3. **The page is the proof of the claim.** A site that says "precise, fast, human" has to actually be those things on a phone over a shared link.
4. **Optimize for someone who already cares.** No persuasion theater, no lead capture — depth for a reader who chose to be here.
5. **Keep content in one place.** Copy and project data stay editable in `src/content.js`.

## Accessibility & Inclusion

The incumbent implementation establishes the baseline: visible keyboard focus styles, a keyboard-reachable theme toggle and mobile menu with correct ARIA state, and `prefers-reduced-motion` fallbacks for smooth scrolling and reveal motion. Any new work preserves that floor.
