# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

### Screenshot

![Article preview component screenshot](images/Article preview.png)

### Links

- Solution URL: [Frontend Mentor Solution](https://rubi-cyber313.github.io/Article-preview-component))
- Live Site URL: [Live Demo](https://rubi-cyber313.github.io/Article-preview-component/))

## My process

### Built with

- Semantic HTML5 markup (`<main>`, `<article>`, `<footer>`, `<time>`)
- Accessibility best practices (ARIA attributes: `aria-label`, `aria-controls`, `aria-expanded`, `role="group"`)
- CSS custom properties (variables)
- Flexbox & CSS Grid
- Mobile-first workflow
- Responsive typography and spacing with `clamp()`
- Vanilla JavaScript

### What I learned

While building this component, I focused on writing clean, semantic, and screen-reader-friendly HTML, a solid mobile-first CSS layout, and understanding the logic behind JavaScript DOM manipulation instead of just copying code.

Some highlights I'm proud of:

**1. Accessible Share Button & Panel structure (HTML):**
Keeping the controller (`<button>`) before the target (`#share-panel`) makes keyboard navigation logical.

```html
<button class="share-button" type="button" aria-label="Share this article" aria-controls="share-panel" aria-expanded="false">
  <img src="images/icon-share.svg" alt="">
</button>

<div class="share-panel" id="share-panel" role="group" aria-label="Share options" hidden>
  <span>Share</span>
  <!-- social share links -->
</div>
```

**2. Mobile-first responsive transition & `z-index` layering (CSS):**
Switching from a vertical stacked layout on mobile to a horizontal side-by-side card at `48rem` while keeping the share button clickable above the mobile share bar.

```css
.share-button {
  position: relative;
  z-index: 3;
}

@media (min-width: 48rem) {
  .card {
    flex-direction: row;
    max-width: 45.625rem;
    overflow: visible;
  }
}
```

**3. State toggling with Vanilla JavaScript:**
Using `querySelector` to select elements and toggling both the `hidden` attribute and `aria-expanded` state in sync on click.

```js
const shrBtn = document.querySelector(".share-button");
const shrPanel = document.querySelector("#share-panel");

shrBtn.addEventListener("click", () => {
  shrPanel.hidden = !shrPanel.hidden;
  shrBtn.setAttribute("aria-expanded", !shrPanel.hidden);
});
```

### Continued development

Going forward, I want to continue practicing:

- Writing JavaScript logic independently from a blank file (breaking problems down into steps first)
- Adding click-outside-to-close and `Escape` key support for interactive popups/panels
- Refining responsive typography and spacing with `clamp()`

### Useful resources

- [MDN Web Docs - ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA) - Helped clarify how `aria-controls` and `aria-expanded` work together for screen readers.
- [MDN Web Docs - clamp()](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp) - Great reference for understanding minimum, preferred, and maximum responsive values.

### AI Collaboration

I used AI tools (Gemini and GitHub Copilot) during this project as a learning guide rather than to generate full code:

- **How I used them:** To review my semantic HTML and accessibility, get step-by-step hints while writing mobile-first CSS on my own, and break down the JavaScript toggle logic line by line.
- **What worked well:** Comparing different approaches (like `querySelector` vs `getElementById`) helped me understand *why* the code works.

## Author

- Website - [Rubi](https://personal-portfolio-dev-93.vercel.app)
- Frontend Mentor - [rubi-cyber313](https://www.frontendmentor.io/profile/rubi-cyber313))
