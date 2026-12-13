# LocalLift Studio

A static starter website for a small social-media-content service aimed at independent local businesses.

## Before taking customers

- Confirm deliverables and prices you can reliably provide in your location.
- Never promise sales, followers, or business growth; results depend on many factors.

## Preview

Open `index.html` in a browser. Google Fonts load when online; system fonts are used otherwise.

## Free hosting

The site is deployed with GitHub Pages and the workflow in `.github/workflows/pages.yml`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already selected. The Pages URL is shown under the repository's Pages settings after the first successful deployment.

GitHub Pages serves static files only. It does not provide a customer form backend or an AI service.

## Poster brief tool

The page includes an in-browser brief form that creates and downloads a PNG using a built-in canvas layout. Brief answers stay in the visitor's browser; no contact form submission or AI model is connected. To add real AI-generated copy or artwork, connect a backend or serverless function to an AI provider and keep its API credential server-side—never put a private key in this public site.
