# Ahmad Arsam · Developer portfolio

I study Computer Science at Parwan University in Afghanistan. I build React interfaces and PHP applications, with a particular interest in search and right-to-left forms.

This site presents four projects. The portfolio links to its source. Private demos are described on the page without links that would require access.

![Desktop view of the portfolio with project and contact navigation](docs/preview.jpg)

## Run locally

Use Node.js 24 and npm. In PowerShell, run

```powershell
git clone https://github.com/AhmadArsam/portfolio.git
cd portfolio
npm.cmd ci
npm.cmd run dev
```

Open the local address printed by Vite. The site needs no database, API keys or environment file.

## Verify a change

| Command | What it checks |
| --- | --- |
| `npm test` | Unique identifiers, HTTPS links and private demo link policy |
| `npm run lint` | JavaScript and JSX with Oxlint |
| `npm run build` | Production output in `dist/` |
| `npm run preview` | Serve the last production build locally |

For a keyboard check, narrow the window, open the navigation menu and press Escape. Focus should return to the toggle. With reduced motion enabled, sections should be readable without waiting for an animation.

## Source guide

- [Portfolio content](src/data/portfolio.js) holds projects, navigation, skills and education.
- [Project cards](src/components/ui/ProjectCard.jsx) render source and demo buttons only when URLs exist.
- [Navigation](src/components/layout/Navbar.jsx) tracks the active section and manages the mobile menu.
- [Scroll reveal](src/hooks/useScrollReveal.js) observes sections. [Styles](src/index.css) handle reduced motion and keyboard focus.

## Contact

[LinkedIn](https://www.linkedin.com/in/ahmad-arsam-849863358/) · [GitHub](https://github.com/AhmadArsam)
