# Portfolio Design System Guidelines

## 1. Project Overview

- Project: UX / Product Design Portfolio
- Framework: React + Vite
- Language: Persian
- Direction: RTL
- Font: IRANYekanX
- Total slides: 21
- Styling: CSS with a shared design-token system
- Primary goal: A professional, coherent and responsive portfolio.

## 2. Supported Viewports

The portfolio must work properly across:

- Mobile: 360px, 390px, 430px
- Tablet: 768px
- Laptop: 1366px, 1440px
- Desktop: 1920px
- Large monitors: up to 2560px

Responsive behavior must be intentional.
Do not simply shrink desktop layouts to fit mobile.

At large widths, content must remain readable and must not stretch excessively.

## 3. Visual Consistency

All slides must follow a shared visual language:

- Consistent page backgrounds
- Consistent typography hierarchy
- Shared spacing scale
- Shared border-radius scale
- Consistent card surfaces
- Consistent border and shadow treatments
- Consistent image frames
- Predictable alignment and content widths

Slide compositions may differ when the content requires it.
Visual consistency does not mean making every slide look identical.

## 4. Design Tokens

Use the existing design tokens as the primary source for:

- Colors
- Typography
- Spacing
- Border radius
- Shadows
- Borders
- Layout dimensions
- Motion and transitions
- Z-index

Avoid introducing new hardcoded values when an existing token is appropriate.

## 5. CSS Architecture

Responsibilities must remain clear:

- tokens.css: foundational design values
- typography.css: font definitions and typography hierarchy
- layout.css: application shell, page layout and containers
- components.css: reusable interface components
- unification.css: shared visual rules across slides
- slide-specific CSS: unique composition and responsive behavior

Global styles must not unintentionally override slide-specific layouts or responsive typography.

Cover and closing slides are intentional exceptions to the shared slide foundation.

## 6. Responsive Requirements

- No horizontal overflow.
- No clipped content.
- No overlapping elements.
- No unreadable text.
- No excessive empty space.
- Cards must adapt to available width.
- Images must preserve their intended aspect ratios.
- Desktop layouts must reflow appropriately on mobile.
- Controls and interactive elements must remain accessible.

## 7. Image Requirements

- Preserve real product screenshots and existing image assets.
- Do not remove actual image elements to simplify layouts.
- Preserve image paths unless a change is necessary.
- Do not replace real product screenshots with decorative CSS graphics.
- Use object-fit intentionally for each image.

## 8. Content Integrity

- Do not invent product features, research findings or business outcomes.
- Do not invent performance metrics.
- Preserve the exact relationship between projects and their reported results.
- Keep project descriptions concise and evidence-based.

## 9. Implementation Workflow

For every change:

1. Inspect the existing implementation.
2. Identify the actual source of the issue.
3. Preserve working structures and existing content.
4. Make the smallest appropriate change.
5. Provide complete, paste-ready code when replacing a file.
6. Run the project and inspect the visual result.
7. Test relevant viewport sizes.
8. Review changes in batches at the end of each major section.

Do not run git diff after every individual file.
Use the existing feature branch for design-system work.

## 10. Review Checklist

Before considering the portfolio complete, verify:

- Visual consistency across all 21 slides
- Typography hierarchy and readability
- Responsive behavior
- Image rendering
- Card consistency
- Spacing and alignment
- Navigation and interactions
- No console errors
- No horizontal overflow
- No unintended CSS overrides
