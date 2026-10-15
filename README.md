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
- Refresh the publication list after editing the CV bibliography:

  ```bash
  python scripts/update_publications.py /path/to/publications.bib
  ```

- The representative papers are selected by BibTeX key in `script.js` (`featuredKeys`).
- Replace `assets/yawen-wang.jpg` to change the portrait.

The public site intentionally leaves out the CV's date of birth, phone number, and project budgets. The source CV is not copied into this repository. Review all public content before publishing updates.
