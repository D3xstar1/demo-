# Lentons Solicitors website preview

Open `index.html` locally or use the GitHub Pages preview at `https://d3xstar1.github.io/demo-/`. The site uses HTML, CSS and JavaScript with no build step.

## Update the preview

1. Back up the current deployment by recording its Git commit.
2. Upload the contents of the website release ZIP to the repository root on `main`.
3. Wait for the Pages deployment to finish in Actions. Open the deployed homepage and a practice page, then check the navigation, profile links, logo, and enquiry draft.
4. If a release breaks the preview, revert the release commit and verify the redeployment.

Keep the preview's `noindex` metadata. The contact form opens a draft addressed to `contact@lentonssolicitors.com`. Use fictional information for tests and arrange receipt confirmation with the inbox owner.

## Maintenance

- Update navigation and footer links across all HTML pages together.
- Keep page titles, descriptions and sharing metadata in sync with page copy. Update URLs when moving to the production hostname.
- Publish only approved legal notices, lawyer details and articles. Restore News & Insights once an approved article is ready.
- Before the GoDaddy release, confirm HTTPS, production indexing, security and the enquiry endpoint. Verify the form and actual inbox receipt on staging and production. Keep account credentials and private reports out of Git.
