# Marlowby

**Open a different city every month.**

Marlowby is a concept website for a monthly subscription box. Each box is packed with goods from small businesses in a different U.S. city, so subscribers can explore a new place, and support local makers, from home.

Built for the BPA Website Design Team event.

## Team

- **Yaswantha**: project lead, research, and development
- **Zeeshan**: design, motion, and accessibility

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Homepage: box-opening spiral, ASCII route map, How It Works, featured plans |
| `/plans` | Postcard, Parcel and Crate plans ($39 to $89 a month), comparison table, FAQ |
| `/cities` | Featured cities, each with a botanical plate, an example box and a local guide |
| `/makers` | Local business directory with live search and category filters |
| `/about` | Mission and story |
| `/signup` | Sign-up form with inline validation |
| `/thanks` | Confirmation page after sign-up |
| any unknown URL | Custom 404, "Return to Sender" |

## Design

- **Color:** 60/30/10 rule. Navy `#14213D` (60%), cream `#F4EDE0` (30%), coral `#FF6B5B` (10%, reserved for actions).
- **Type:** Fraunces (headlines), Public Sans (body), IBM Plex Mono (labels), Silkscreen (pixel tags).
- **Styles:** botanical plates with holographic foil, Japanese ink with frosted glass, and ASCII with pixel art.
- **Art:** every illustration is drawn in code with SVG and math. The site uses no stock photos.
- **Motion:** action spiral, zero gravity, 3D tilt, number pop-in, icon swap, error shake and organic shimmer. All motion turns off when the visitor's system asks for reduced motion.

## Accessibility

- Skip link, semantic landmarks and visible focus styles
- Keyboard-friendly navigation; Escape closes the mobile menu
- Form errors are announced and focus moves to the first error
- Main text contrast of 13.7:1
- Responsive down to a 375 px wide screen

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lenis

## Run it locally

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To make a production build:

```bash
npm run build
npm start
```

## Project structure

```
app/          one folder per page, plus the layout, global styles and 404
components/   shared UI; art/ holds the code-drawn illustrations, fx/ the animations
lib/          site data (cities, makers, plans) and the generators behind the art
```

## Notes

- This is a front-end concept. Forms validate and lead to the thank-you page, but there are no payments, accounts or database.
- All makers shown are fictional placeholders.

## AI usage

AI was used at Level 2 with citation, as allowed by the event. Claude Code (Anthropic) assisted with converting our hand-written HTML and CSS concept into React components, coding the animations and code-drawn art, debugging, and accessibility checks. The concept, research, design direction, content and final decisions are the team's own. Full details are on our AI Usage and Documentation Form.
