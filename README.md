# Personal Research Office

A minimal, multi-page personal research website built with plain HTML, CSS, and JavaScript. All copy and links in square brackets or marked as examples are placeholders.

## Pages

- `index.html` — home page
- `about.html` — About Me
- `projects.html` — Projects
- `publications.html` — Publications
- `blog.html` — Blog / notebook
- `experience.html` — Experience and education
- `contact.html` — Contact details and external profiles

## Preview locally

Open `index.html` in a browser. The site uses relative links and does not require a build step or server.

## Publish with GitHub Pages

1. Create a new GitHub repository. A repository named `yourusername.github.io` publishes at `https://yourusername.github.io/`; a regular repository publishes at `https://yourusername.github.io/repository-name/`.
2. Add the contents of this folder to the repository's root and commit them to the `main` branch.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After GitHub finishes publishing, open the Pages URL shown in Settings.

## Personalize

Search the HTML pages for `[Your Name]`, square-bracketed prompts, and example dates. Replace the email and profile URLs on `contact.html`. Update the page title, descriptions, and initials (`[YN]`) too. The visual style and typography are shared through `assets/site.css`.

The stylesheet loads its fonts from Google Fonts when a visitor is online; system serif and sans-serif fallbacks are included.
