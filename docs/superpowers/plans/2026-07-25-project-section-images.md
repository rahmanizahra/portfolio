# Project Section Image-First Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add screenshot images to project cards and update the section tagline to make the "Projects and case studies" section more visually prominent.

**Architecture:** Each project object gains an `image` field. The project card renders an `<img>` as its first child. CSS handles sizing, border radius, aspect ratio, and removes the now-unnecessary fixed `min-height`. No new files — two files modified.

**Tech Stack:** React 19 + TypeScript + vanilla CSS (custom properties)

## Global Constraints

- Three PNG screenshots must live in `public/`: `movie-atlas.png`, `dashboard-ui.png`, `ecommerce-skincare.png`
- `aspect-ratio: 16 / 9` for all project images
- `object-fit: cover` on images
- Card `min-height: 420px` is removed — cards size naturally
- Image corners: `border-radius: 28px 28px 0 0`
- `border-bottom: 1px solid var(--line)` separates image from text
- Section tagline changes to: "Real projects, real code — each one built to solve a specific business need."
- No changes to grid layout, responsive breakpoints, or other sections

---

### Task 1: Add image field to project data, render `<img>` in card

**Files:**
- Modify: `src/main.tsx`

- [ ] **Step 1: Add `image` field to each project object**

In `src/main.tsx`, add `image: '/movie-atlas.png'` to the MovieAtlas project object (after `title`):

```tsx
const projects = [
  {
    title: 'MovieAtlas',
    image: '/movie-atlas.png',
    type: 'React Movie Discovery App',
    // ...
  },
  {
    title: 'Dashboard UI',
    image: '/dashboard-ui.png',
    type: 'React Analytics Dashboard',
    // ...
  },
  {
    title: 'E-commerce for Skin Care',
    image: '/ecommerce-skincare.png',
    type: 'React E-commerce Store',
    // ...
  },
];
```

- [ ] **Step 2: Render `<img>` as the first child of each project card**

Inside the `.project-card` `<article>`, add the `<img>` element before the existing `<div className="project-topline">`:

```tsx
<article className="project-card" key={project.title}>
  <img src={project.image} alt={`${project.title} screenshot`} />
  <div className="project-topline">
    {/* ... rest unchanged ... */}
  </div>
</article>
```

- [ ] **Step 3: Verify the markup compiles**

Run: `npx tsc --noEmit`
Expected: No TypeScript errors.

- [ ] **Step 4: Commit**

```bash
git add src/main.tsx
git commit -m "feat: add image field and <img> to project cards"
```

---

### Task 2: Add image styles, remove fixed min-height

**Files:**
- Modify: `src/styles.css`

- [ ] **Step 1: Add `.project-card img` styles**

Add the following block in `src/styles.css`, right after the existing `.project-card` rule (after line 317):

```css
.project-card img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 28px 28px 0 0;
  border-bottom: 1px solid var(--line);
}
```

- [ ] **Step 2: Remove `min-height` from `.project-card`**

In the existing `.project-card` rule (line 312), remove the line:

```css
min-height: 420px;
```

So the rule becomes:

```css
.project-card {
  display: flex;
  flex-direction: column;
  /* min-height: 420px;  ← removed */
  padding: 26px;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev` (or equivalent) and check:
- All three cards show their image at the top
- Images are 16:9, cover the space, with rounded top corners
- The 1px bottom border separates image from text
- Cards are uniform height despite different text lengths
- Hover lift works on the full card
- Responsive at 880px: cards stack, images scale

- [ ] **Step 4: Commit**

```bash
git add src/styles.css
git commit -m "feat: add project image styles, remove fixed card min-height"
```

---

### Task 3: Update section heading tagline

**Files:**
- Modify: `src/main.tsx`

- [ ] **Step 1: Replace the section tagline**

In `src/main.tsx`, inside the `<section className="section" id="work">`, find the `<p>` after `<h2>Projects and case studies</h2>` and replace its content:

```tsx
<p>
  Real projects, real code — each one built to solve a specific business need.
</p>
```

- [ ] **Step 2: Commit**

```bash
git add src/main.tsx
git commit -m "feat: update project section tagline"
```
