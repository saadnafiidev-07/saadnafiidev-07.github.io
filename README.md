# My Portfolio
A personal portfolio website for a Full Stack Developer.

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript

## Features
- Responsive design
- Dark and Light themes
- English, French and Arabic languages
- RTL support for Arabic
- Projects showcase in two tiers: Featured Projects (large cards) and More Projects (compact cards)
- Education and experience section
- Contact form with email integration

## Project Structure
MyPortfolio/
- index.html
- css/
- js/
- assets/
- README.md

## Run Locally
Open `index.html` in your browser.
For a better development experience, use the Live Server extension in VS Code.

## Customization
- `js/main.js` → `siteConfig`: add your email, LinkedIn and GitHub. Empty entries are hidden automatically.
- `js/projects.js` → edit the projects. `featured: true` shows a large card in Featured Projects, `featured: false` shows a compact card in More Projects. Links that are empty, `#` or template values are not displayed.
- `assets/images/` → add project screenshots (`project-1.png`, ...). Compact cards crop them to 16:10.
- Live demos of the libraries use GitHub Pages (`https://saadnafiidev-07.github.io/<repo>/`). Enable Pages on each repository: Settings > Pages > Deploy from branch `main` / root.

## License
Personal portfolio project.