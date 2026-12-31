# Rachel Gallegos — executive leadership portfolio
A static Astro leadership portfolio for Rachel Gallegos, rebuilt from her public Wix portfolio. The existing Wix website and domain settings remain independent.

## Review locally
Requires Node.js 22.12+.
```sh
npm ci
npm run dev
```
Then open the local URL printed by Astro. For production verification:
```sh
npm run build
npm run preview
```

## Content and approval
- Home, three individual case studies, résumé with print/save PDF, contact links and custom 404.
- Career dates, role descriptions, public email/LinkedIn, headshot, and award certificate come from the existing public portfolio: https://rachgallego.wixsite.com/rachgallegos
- Official team award: https://devportalawards.org/winners
- Public developer portal: https://developer.sage.com/intacct
- AI case is explicitly a concept, not an implemented product or measured result.
- Original conceptual case illustrations contain no employer interface captures.
- No internal metrics, project trackers, private roadmaps, draft presentations, or proprietary screenshots are included. Verify the accuracy and permission to reuse all copy, contact details, and images before publishing.

## Publish only after owner approval
1. Review the site and confirm the public content, image rights, GitHub account and repository name.
2. Create a GitHub repository (private while reviewing; confirm GitHub Pages eligibility/visibility before making any repository public). Copy the source files, including hidden .github and .gitignore, into its root. Never commit node_modules, dist, or secrets.
3. GitHub Settings > Pages > Build and deployment > Source: GitHub Actions.
4. Run **Build and deploy portfolio to GitHub Pages** manually from the Actions tab. This workflow deliberately has no push trigger.
5. The project detects GitHub owner/repo and produces root paths for a user site (username.github.io) or repo-prefixed paths for a project site. Check the actual published URL.
6. Keep existing Wix live until the new URL is approved. Do not change domain settings without explicit approval. If a custom domain is approved later, set PUBLIC_SITE_URL and PUBLIC_BASE_PATH appropriately in the build workflow; follow GitHub’s custom domain setup separately.

GitHub Pages deployment is intentionally manual. No custom domain is configured.

## Verification performed
- Production build generated the home, three case-study pages, résumé, and 404.
- Tested 1440 px and 390 px layouts on all five main routes in Chromium; checked for broken images, page errors and horizontal overflow.
- Verified résumé print control, and built with a test GitHub repository path to check prefixed links/assets.
- Live deployment status is available in the repository’s Actions and Pages settings.
