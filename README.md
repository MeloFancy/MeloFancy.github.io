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
- Refresh the publication list after editing the CV bibliography:

  ```bash
  python scripts/update_publications.py /path/to/publications.bib
  ```

  For a new paper, put its DOI or URL in the bibliography, or add a verified publisher/proceedings URL to `scripts/publication_links.json`. Add its research direction to `scripts/publication_topics.json`; until then, it appears under "Other research." To regenerate automatically during local editing, run `python scripts/watch_publications.py /path/to/publications.bib` alongside the preview server.

- Replace `assets/yawen-wang.jpg` to change the portrait. A 9:10 portrait at 900 × 1000 pixels or larger fits the current crop well; keep the face near the horizontal center with some space above the head.
- Keep reviewer service records in `content/academic-service.json`. This file is not loaded by the page. Journal reviewing is recorded without a year; conference reviewing includes its year.
- Paper awards are attached by bibliography key in `scripts/update_publications.py` so they survive publication-list regeneration. The RE 2020 Distinguished Paper Award is attached to `wang2020deep`.
- Presentation formats are also attached by bibliography key. `wang2026deft` is marked as an ACL 2026 oral presentation.

The page lists peer-reviewed conference and journal papers by year, with matching type icons at the start of every entry and one publication-page link per paper (on its title). The interactive research atlas reads the generated `publications.json` feed, maps every paper by year and research direction, and uses icons for conference and journal papers. Year, direction, type, and text search can be combined to filter the list; selecting a paper in the atlas locates its entry. The generator also writes `publications.js` as an initial-render fallback. Open tabs check for a changed JSON feed every minute and when the tab becomes active, then redraw the atlas and list. On GitHub Pages, a bibliography edit becomes visible only after the regenerated files are pushed and the static site is deployed. Entries marked only as arXiv or without a publication venue are omitted. The link file also corrects two issue years where the CV bibliography's year differs from the journal issue.

## Private visitor analytics

The site is prepared for a private Umami dashboard. Tracking is **off** until an Umami website is created and `analytics-config.js` is filled with its website ID and exact production hostname in `allowedHosts`. The tracker runs only on that HTTPS hostname, never on localhost. No API key or password belongs in this repository. Leave Umami sharing disabled so visitor statistics remain visible only to the account owner.

Setup after the homepage has a public HTTPS address:

1. Sign in to [Umami Cloud](https://cloud.umami.is/) (or a self-hosted Umami instance). In **Websites**, choose **Add website**, enter a name and the site's hostname, and save it. Keep the website in the personal account and do not create a Share URL.
2. Open that website's **Edit → Tracking code** and copy only its `data-website-id` value. Put it in `websiteId` in `analytics-config.js`. Set `allowedHosts` to the exact production hostname in lowercase, for example `["melofancy.github.io"]`. For self-hosting, also set `scriptUrl` to the instance's HTTPS tracker script URL.
3. Publish those file changes with the rest of the site. Visit the production URL once and check the Umami dashboard's realtime view. If it stays empty, check the browser Network panel for the tracker request and consider whether an ad blocker is blocking it.
4. In the private Umami dashboard, use **Overview** for the day-by-day visits/pageviews trend; use the location, referrer, browser, and device breakdowns for audience summaries. Under **Events**, `publication-open` shows article-link clicks, with the `paper` property identifying the article. Contact and profile links have their own event names. These are click counts, not proof that an email was sent or a paper was read.

These are aggregate measures, not visitor names or contact details. The homepage does not display visitor statistics.

The Google Scholar link was supplied by the site owner. The OpenReview link points to an author search that returns the same papers as the CV; a personal OpenReview profile URL has not yet been confirmed. DBLP and GitHub are intentionally absent.

## Information to add later

- If available, replace the OpenReview author search with a confirmed personal profile URL.
- If you want a downloadable CV, provide a public version that excludes private information.

The public site intentionally leaves out the CV's date of birth, phone number, and project budgets. The source CV is not copied into this repository. Review all public content before publishing updates.
