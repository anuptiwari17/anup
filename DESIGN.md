# Design Language

This document is the working guide for the portfolio's visual design and interaction patterns. Keep it in sync with `styles/globals.css` and the shared components when the site changes.

## Design intent

The site should feel like a personal portfolio made with care: calm, clear, editorial, and quietly distinctive. Let the work and writing carry the personality. Avoid decoration that competes with the content.

- Prefer simple layouts, clear hierarchy, and generous but purposeful space.
- Use thin borders and restrained color to organize content.
- Keep writing direct, specific, and conversational.
- Make every interaction easy to understand before it is used.

## Color

Use the CSS variables in `styles/globals.css`; do not add isolated colors for standard UI.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#f7f7f4` | `#171816` | Page canvas |
| `foreground` | `#20211f` | `#f1f1ec` | Main text |
| `muted-foreground` | `#6b6d67` | `#a7a9a2` | Supporting text |
| `border` | `#e3e4de` | `#2c2924` | Dividers and outlines |
| `accent` | `#f1e7e1` | `#30221d` | Quiet highlighted states |
| `ring` | `#b95538` | `#e38363` | Focus and small emphasis |

Keep the warm accent for links, focus, and a few intentional highlights. Most surfaces should use the page, card, and muted tokens.

## Typography

- **Satoshi** is the default interface and body face.
- **Erode** is the editorial serif. Use it sparingly for expressive moments.
- **Geist Mono** is for compact metadata, dates, and technical labels.
- Use weight and size to establish hierarchy before adding color or decoration.
- Keep body copy readable, with a comfortable line height and a moderate measure.

## Layout and spacing

- Main content is centered and generally capped at `48rem` (`max-w-3xl`).
- Keep page headings, project content, and footer aligned to the same content edges.
- Use a consistent spacing scale from Tailwind utilities. Group related content closely and separate sections with whitespace or a single border.
- Project grids use one column on narrow screens and two columns at the `sm` breakpoint. Images keep a consistent aspect ratio.
- At small widths, stack content instead of squeezing labels and copy into narrow columns.

## Components

- Use semantic elements and shared UI primitives where available.
- Use thin borders and modest corner radii. Avoid heavy shadows, gradients, glowing effects, and decorative badges unless the content needs them.
- Keep project cards quiet: image, title, category, a short summary, and clear links.
- Put longer project explanations behind a clearly named “More details” action. Present them in one consistent, labeled layout with the same alignment for every project.
- Keep navigation and controls visually secondary to page content.

## Motion and microinteractions

Motion should confirm an action or add a small sense of polish. It should never delay the task or draw attention to itself.

- Use short color, opacity, and small transform changes for hover and focus feedback.
- Image hover zoom is subtle and slow; card movement is limited to a few pixels.
- Use a restrained fade and scale for dialogs and a small arrow shift for directional links.
- Avoid looping, bouncing, parallax, cursor-following effects, and large entrance choreography in normal page content.
- Honor `prefers-reduced-motion`; the global reduced-motion rule in `styles/globals.css` is required for new motion.
- Provide an equally clear keyboard focus state for every pointer interaction.

## Accessibility and responsive behavior

- Use headings in order, descriptive link text, meaningful image alt text, and native buttons for actions.
- Ensure dialog content has a title, a description, a visible close control, and keyboard dismissal.
- Keep focus indicators visible and color contrast sufficient in both themes.
- Check layouts at narrow mobile, standard mobile, tablet, and desktop widths before shipping.

## Adding or changing a pattern

1. Check whether an existing token or component already solves the need.
2. Keep the change consistent across light and dark themes.
3. Check keyboard use, mobile layout, and reduced-motion behavior.
4. Update this guide when a shared visual rule or interaction pattern changes.
