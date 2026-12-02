# Yawen Wang · Academic homepage

A bilingual, responsive academic homepage built with plain HTML, CSS, and JavaScript. It has no build step or package dependencies and is ready for GitHub Pages. Content is drawn from the LaTeX CV at `/root/autodl-tmp/My-Latex-Space/CV_yawen/`.

## Local preview

```bash
python -m http.server 8000
```

Open <http://localhost:8000>. The page can also be served by any static web server.

## Publish on GitHub Pages

1. Create a **public** repository named `<your-GitHub-username>.github.io` for the root URL `https://<your-GitHub-username>.github.io/`. A repository with another name publishes at `https://<your-GitHub-username>.github.io/<repository>/`.
2. Push these files to the repository's `main` branch.
3. In **Settings → Pages**, set **Source** to **Deploy from a branch**, branch `main`, folder `/(root)`, and save.

All asset paths are relative, so the site works at either URL. The empty `.nojekyll` file disables Jekyll processing.

## Update content

- Edit page copy in `index.html` and translations in `script.js`.
- After changing site content, update the `<time id="last-updated-date" datetime="YYYY-MM-DD">` date in `index.html`. The displayed date follows the selected language; it is a content update date, not the visitor's current date.
- Refresh the publication list after editing the original Google Scholar export at `/root/autodl-tmp/My-Latex-Space/CV_yawen/publications_google.bib`:

  ```bash
  python scripts/update_publications.py
  ```

  The script reads `publications_google.bib` by default. You can pass another bibliography path as an argument. Google Scholar exports usually omit DOI and URL fields, so add a verified publisher/proceedings URL for each new non-arXiv paper to `content/publications/links.json`. Add its research direction to `content/publications/topics.json`; topic assignments are curated manually, not inferred automatically by an LLM, and unassigned papers appear under "Other research." The site bolds Yawen Wang / 王亚文 automatically; author asterisks are kept separately in `content/publications/author_metadata.json` because Google Scholar does not export them. The `starredAuthors` list contains non-first-author papers confirmed as co-first or corresponding-author work; first-author papers are never starred. New non-first-author entries are reported by the script and must be confirmed before adding a star. To regenerate automatically while editing, run `python scripts/watch_publications.py` alongside the preview server.

- Replace `assets/yawen-wang.jpg` to change the portrait. A 9:10 portrait at 900 × 1000 pixels or larger fits the current crop well; keep the face near the horizontal center with some space above the head.
- Keep reviewer service records in `content/academic-service.json`. The `displayOnPage` flag controls whether these records are shown. Journal reviewing is recorded without a year; conference reviewing includes its year. JSON content is kept under `content/`; `scripts/` contains executable maintenance code.
- Publication topics are assigned by each paper's primary research object and goal: AI agent quality, safety, and behavior analysis covers agent testing, explainability, failure attribution, robustness, and security; traditional software testing and quality covers software products such as mobile apps, even when AI agents are used as the testing method; requirements and user feedback covers requirements, issue reports, reviews, and feature requests. The `other` topic is for work outside these areas.
- Paper awards are attached by bibliography key in `scripts/update_publications.py` so they survive publication-list regeneration. The RE 2020 Distinguished Paper Award is attached to `wang2020deep`.
- Presentation formats are also attached by bibliography key. `wang2026deft` is marked as an ACL 2026 oral presentation.

The page lists peer-reviewed conference and journal papers by year, with matching type icons at the start of every entry and one publication-page link per paper (on its title). The publication overview reads the generated `publications.json` feed and shows a vertical, stacked bar for each year, with conference and journal papers in separate colors. It shows the seven most recent years by default and can expand to all years. Year, direction, type, and text search filter the list. The generator also writes `publications.js` as an initial-render fallback. Open tabs check for a changed JSON feed every minute and when the tab becomes active, then redraw the overview and list. On GitHub Pages, a bibliography edit becomes visible only after the regenerated files are pushed and the static site is deployed. Entries marked only as arXiv or without a publication venue are omitted. The link file also corrects publication metadata where the Google Scholar export is incomplete or differs from the final venue record.

## Private visitor analytics

The site is prepared for a private Umami dashboard. Tracking is **off** until an Umami website is created and its website ID is added to `analytics-config.js`. The allowed production hostname is preset to `melofancy.github.io`; the tracker runs only on that HTTPS hostname, never on localhost. No API key or password belongs in this repository. Leave Umami sharing disabled so visitor statistics remain visible only to the account owner.

Setup after the homepage has a public HTTPS address:

1. Sign in to [Umami Cloud](https://cloud.umami.is/) (or a self-hosted Umami instance). In **Websites**, choose **Add website**, enter a name and the site's hostname, and save it. Keep the website in the personal account and do not create a Share URL.
2. Open that website's **Edit → Tracking code** and copy only its `data-website-id` value. Put it in `websiteId` in `analytics-config.js`. If using a custom domain, add that exact production hostname in lowercase to `allowedHosts`. For self-hosting, also set `scriptUrl` to the instance's HTTPS tracker script URL.
3. Publish those file changes with the rest of the site. Visit the production URL once and check the Umami dashboard's realtime view. If it stays empty, check the browser Network panel for the tracker request and consider whether an ad blocker is blocking it.
4. In the private Umami dashboard, use **Overview** for the day-by-day visits/pageviews trend; use the location, referrer, browser, and device breakdowns for audience summaries. Under **Events**, `publication-open` shows article-link clicks, with the `paper` property identifying the article. Contact and profile links have their own event names. These are click counts, not proof that an email was sent or a paper was read.

These are aggregate measures, not visitor names or contact details. The homepage does not display visitor statistics.

The Google Scholar and OpenReview profile URLs were supplied by the site owner. DBLP and GitHub are intentionally absent.

## Information to add later

- If you want a downloadable CV, provide a public version that excludes private information.

The public site intentionally leaves out the CV's date of birth, phone number, and project budgets. The source CV is not copied into this repository. Review all public content before publishing updates.
