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
- Refresh the publication list after editing the CV bibliography. Add a verified publisher, DOI, or proceedings link to `scripts/publication_links.json` for each new peer-reviewed paper first:

  ```bash
  python scripts/update_publications.py /path/to/publications.bib
  ```

- Replace `assets/yawen-wang.jpg` to change the portrait.

The page lists peer-reviewed conference and journal papers by year. Entries marked only as arXiv or without a publication venue are omitted. The link file also corrects two issue years where the CV bibliography's year differs from the journal issue. Article titles and the “Article page” label open the verified publication page.

## Information to add later

- Confirm the Google Scholar profile URL.
- Confirm the DBLP author profile URL; current search results include a name-disambiguation page.
- Confirm which GitHub profile should be linked. The locally authenticated account is `MeloFancy`, but the site does not assume it is your academic profile.
- If you want a downloadable CV, provide a public version that excludes private information.

The public site intentionally leaves out the CV's date of birth, phone number, and project budgets. The source CV is not copied into this repository. Review all public content before publishing updates.
