# Aaron Ferdinand — Research Office

A static, multi-page GitHub Pages site with a dark, futuristic academic visual direction. Built with HTML, CSS, and vanilla JavaScript; no build tools are required.

## Pages

About Me, Projects, Publications, Blog, Experience, and Contact each have their own HTML page. `index.html` is the landing page.

## Interactive details

- A live UTC clock and animated research counters
- A responsive navigation index for smaller screens
- Project and publication category filters
- A pointer-reactive research observatory with phase-space, model-graph, and synthetic climate-field views
- Original contour and orbital artwork, hover states, and reduced-motion support

## Preview and publish

Open `index.html` in a browser to preview. To publish, create a GitHub repository, add the contents of this folder to its root, and enable GitHub Pages from **Settings → Pages** using the `main` branch and `/ (root)`. See GitHub Pages settings for the published URL.

## Replace the placeholders

Update `[YOUR NAME]`, locations, research summaries, dates, email, and profile links in the HTML and `assets/site.js`. The page content is defined in the `pages` object in `assets/site.js`; the shared layout and visual system are in `assets/style.css`. The homepage observatory renderer is isolated in `assets/js/observatory.js`; its climate contours are synthetic illustrations, not observational data.

Fonts load from Google Fonts when online; system fallbacks are included.
