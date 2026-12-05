# gyro-uyt.github.io

Portfolio + blog. Eleventy, plain HTML & CSS, Markdown posts.

## Local
    npm install
    npm run dev      # http://localhost:8080
    npm run build    # output in _site/

## Edit
- Landing page: `src/index.njk`
- Projects: `src/_data/projects.json`
- About: `src/about.njk`
- Name, email, GitHub link: `src/_data/site.js`
- Theme colors/fonts: top of `src/css/style.css`

## New post
Copy `src/posts/_template.md.txt` to `src/posts/your-slug.md`.
Syntax: `##` sections, ```` ```nix file.nix ```` code window, `::: note|nix|warn` callouts.

## Publish
Push to `main`. Repo Settings -> Pages -> Source: GitHub Actions.
