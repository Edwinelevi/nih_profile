# Personal Academic Profile — GitHub Pages

A responsive NIH-biosketch-inspired profile made with plain HTML, CSS and JavaScript.

## Files
- `index.html` — content and page structure
- `style.css` — visual design and mobile layout
- `script.js` — mobile menu, automatic year and contact form behaviour

## Before publishing
1. In `script.js`, replace `your.email@example.com` with your real contact email.
2. Review the academic year, study dates, skills and project descriptions in `index.html`.
3. Add links to your GitHub profile and repositories if available.
4. Remove any skill or project claim that you cannot personally explain or demonstrate.

## Contact form behaviour
GitHub Pages only hosts static files. It cannot run server-side code or directly receive/store form submissions. The JavaScript validates the form and opens the visitor's email application with a pre-filled message. The visitor must press Send. For direct website submissions, connect a form provider such as Formspree; do not put private API keys in a public repository.

## Publish using GitHub Pages
1. Create a new **public** GitHub repository, e.g. `personal-profile`.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then click **Save**.
6. Wait for deployment. The address will look like `https://YOUR-USERNAME.github.io/personal-profile/`.

## Understanding the code
HTML defines the sections and form. CSS controls the appearance and responsive layout. JavaScript controls the mobile menu, displays the current year, validates contact details and creates a `mailto:` link.
