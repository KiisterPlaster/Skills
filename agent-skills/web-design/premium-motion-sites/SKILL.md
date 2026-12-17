---
name: premium-motion-sites
description: Plan, build, and polish premium motion-led marketing sites with art-directed imagery, confident typography, precise interaction, and production-grade accessibility and performance. Use when creating a high-end landing page, portfolio, product launch, or immersive web experience; do not use to add motion to a small UI fix.
---

# Premium Motion Sites

Create a distinctive, finished website—not a collection of effects. Use MotionSites-like ambition as a quality bar for composition, motion, and craft, never as a request to copy another site's identity, layout, assets, or copy.

## 1. Set the art direction before coding

- Identify the audience, product, conversion goal, content, and strongest proof point. State one visual thesis in a sentence.
- Study supplied references for principles only: hierarchy, pacing, image treatment, type scale, depth, and interaction. Record what to borrow and what must remain original.
- Build a small visual system: display and text type roles, palette, spacing rhythm, grid, surface/material rules, image art direction, and motion vocabulary. Use real product imagery or create a coherent image brief; never leave generic placeholder gradients as the final art direction.
- Sketch the page as a sequence: opening statement, product proof, detail, contrast/pause, and clear close. Every section must advance the story or user decision.

## 2. Build the responsive composition

- Make the first viewport communicate what the product is, why it matters, and what to do next. Keep the primary action obvious and specific.
- Use a strong editorial grid, deliberate negative space, and varied section rhythm. Avoid repeating the same centered heading-plus-card template.
- Design mobile as a deliberate composition, not a compressed desktop. Recheck text wrapping, crop, focal point, navigation, touch targets, and section height at narrow widths.
- Keep semantic HTML, one useful `h1`, landmark regions, descriptive image alternatives, visible keyboard focus, and sufficient contrast. Decorative media must not obscure content or controls.

## 3. Direct motion with restraint

- Write a motion brief for each key moment: trigger, subject, direction, duration, easing, and the information the movement communicates.
- Establish hierarchy with a small number of authored moments: one hero reveal, purposeful section transitions, and responsive interaction feedback. Do not animate every element or add motion without meaning.
- Prefer transform and opacity; avoid layout-thrashing animation. Keep scroll-linked motion bounded and ensure content is visible if scripts or animation fail.
- Respect `prefers-reduced-motion`; provide a useful static state. Make hover behavior available to keyboard and touch users, and do not make essential information hover-only.
- Avoid forced scroll hijacking, infinite high-frequency effects, and motion that competes with reading or conversion.

## 4. Protect production quality

- Treat copy, URLs, media, and user input as untrusted. Do not inject untrusted strings with `innerHTML`; use text nodes or safe DOM APIs. Avoid `eval` and dynamically constructed code.
- Use HTTPS and reputable, necessary dependencies only. Prefer local assets for reproducible previews; document unavoidable external services and their failure behavior. Never embed credentials or private endpoints in client code.
- Validate and constrain asset paths, file types, dimensions, and sizes. Avoid loading arbitrary remote URLs from user-controlled values; use an explicit host allowlist where remote media is needed.
- Defer noncritical media, provide poster/fallback states, reserve image dimensions to prevent layout shift, and keep the page usable on slower devices.

## 5. Verify the finished experience

1. Run the page with a clean browser console and verify every link, interaction, and media fallback.
2. Inspect desktop and narrow mobile widths; test keyboard-only navigation, focus visibility, and reduced motion.
3. Check contrast, semantic landmarks, heading order, image alternatives, and touch target size.
4. Profile the heaviest animation and media path. Remove unnecessary work, oversized assets, and console errors.
5. Compare the rendered result to the visual thesis and references. Fix the largest mismatch before polishing small details.

## Acceptance bar

The page has a specific visual idea, original and coherent art direction, a clear conversion path, purposeful motion, responsive composition, accessible static and interactive states, no unsafe content injection, and a graceful experience when assets or scripts fail.
