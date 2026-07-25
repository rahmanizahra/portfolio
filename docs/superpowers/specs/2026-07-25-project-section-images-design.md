# Project Section Image-First Redesign

**Date:** 2026-07-25
**Status:** Approved

## Goal

Make the "Projects and case studies" section more visually prominent by adding screenshot images to each project card, using a clean image-first layout.

## Design

### Data Model

Each project object gains an `image` field pointing to a PNG screenshot in `public/`:

```ts
const projects = [
  {
    title: 'MovieAtlas',
    image: '/movie-atlas.png',
    // ... existing fields unchanged
  },
  {
    title: 'Dashboard UI',
    image: '/dashboard-ui.png',
    // ...
  },
  {
    title: 'E-commerce for Skin Care',
    image: '/ecommerce-skincare.png',
    // ...
  },
];
```

### Card Layout

- Image sits at the top of each card as the first child element
- Full card width, `border-radius: 28px 28px 0 0` matching the card's top corners
- `aspect-ratio: 16 / 9` for uniform sizing across all screenshots
- `object-fit: cover` to handle any dimension mismatches without distortion
- A 1px bottom border (`border-bottom: 1px solid var(--line)`) separates image from text content
- The existing text layout (status, title, type, description, tags, link) remains unchanged below the image

### Visual Behavior

- Cards lose their fixed `min-height: 420px` — they grow naturally with the image
- Hover interaction unchanged: `translateY(-2px)` lifts the entire card including the image
- Hover shadow enhancement unchanged: `box-shadow: 0 28px 90px rgba(0,0,0,0.36)`
- Three-column grid on desktop, single column below 880px

### Section Heading Update

Replace the placeholder tagline:

> ~~This portfolio is designed to grow. MovieAtlas is featured now, with additional client-style case studies ready to add as new projects are completed.~~

With:

> Real projects, real code — each one built to solve a specific business need.

### Assets Required

Three PNG screenshots placed in `public/`:
- `movie-atlas.png` — MovieAtlas app screenshot
- `dashboard-ui.png` — Dashboard UI screenshot
- `ecommerce-skincare.png` — E-commerce for Skin Care screenshot

These should be captured at a resolution that looks sharp at the rendered card width (~340px on desktop at 3 columns, up to full container width on mobile).

## Files Changed

- `src/main.tsx` — add `image` field to each project object and render `<img>` in the card
- `src/styles.css` — add `.project-card img` styles for sizing, border radius, and aspect ratio

## Out of Scope

- No changes to other sections (hero, services, skills, testimonial, contact)
- No layout changes to the grid structure or responsive breakpoints
- No animation or interaction additions beyond existing hover behavior
