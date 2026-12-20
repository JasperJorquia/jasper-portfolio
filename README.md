# Jasper Lim · Portfolio

My personal portfolio. I'm an Information Technology student at Holy Cross of Davao College in Davao City, Philippines, and I build web apps with PHP, MySQL, JavaScript and Next.js.

**Live site:** coming soon on Vercel

![The Projects page in dark mode, with the drifting brick background](docs/screenshot.png)

## What's inside

| Page | What you'll find |
|---|---|
| **Home** | An overview of everything, plus the tools I use every day |
| **About** | My story, my education, and what I care about when I build |
| **Projects** | The apps I've built, each with screenshots, the stack, a live demo and the code |
| **Certificates** | Certificates you can open and zoom into |
| **Pictures** | A photo journal of workshops, company visits and community outreach |
| **Resume** | My resume to read in the page or download as a PDF |
| **Contact** | A contact form, plus email and social links |

## Featured projects

- **[Circlo](https://ws101project-circlo-app-production.up.railway.app/index.php)**: a neighborhood web app for giving and lending reusable items, and for organizing help after a flood or fire. Built with PHP and MySQL, hosted on Railway. [Code](https://github.com/JasperJorquia/ws101project-Circlo-App)
- **San-San Gas Depot**: an LPG sales and inventory system for a gas depot in Davao City, with a point of sale, restocking and daily reports. Built with PHP and MySQL. [Code](https://github.com/WyvernDC/SANSAN_GAS_DEPOT)

## Details worth a look

- **Brick background**: minimal outline bricks drift slowly behind every page, and small bricks pop out of the mouse pointer as it moves.
- **Dark and light mode**: follows the visitor's device setting, with a switch in the sidebar.
- **Pause animations**: one button stops all motion, and the site also respects the "reduce motion" setting on the visitor's device.
- **Photo journal**: each picture opens with its date, place and the story behind it.
- **Certificate viewer**: click a certificate to open it, then zoom in and drag around to read the details.
- **Contact form**: checks each field before sending, then opens the visitor's email app with the message filled in.
- **Works everywhere**: phones, tablets and desktops, and every control can be reached with the keyboard.

## Built with

- [Next.js 16](https://nextjs.org) and [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Phosphor Icons](https://phosphoricons.com)
- Hosted on [Vercel](https://vercel.com)

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/JasperJorquia/jasper-portfolio.git
cd jasper-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site for development, reloading as you edit |
| `npm run build` | Builds the production version, the same build Vercel runs |
| `npm run start` | Serves the production build locally |
| `npm run lint` | Checks the code for mistakes |

## Editing the content

All the text, links and lists live in one file, [`src/data/profile.ts`](src/data/profile.ts). Change the words between the quotes and the whole site updates.

| To change | Edit |
|---|---|
| Name, headline, email, phone, social links | `profile` |
| About text, story and values | `about` |
| Education | `education` |
| Projects | `projects` |
| Certificates | `certificates` |
| Photo journal | `pictures` |
| Daily tools | `workflow` |

**Images** go in `public/images/` (`projects/`, `certificates/` or `pictures/`). Then set the `image` field to the path, for example `"/images/projects/my-app.png"`.

**Profile photo:** save it as `public/images/me.jpg` and set `image: "/images/me.jpg"` in `profile`. It replaces the JL initials everywhere.

**Resume:** save the PDF as `public/resume.pdf`. The Resume page and the download buttons appear automatically.

## Project structure

```
src/
  app/          One folder per page, plus the layout and global styles
  components/   Sidebar, brick background, galleries, viewers, contact form
  data/         profile.ts: every piece of text and every link on the site
public/
  images/       Project screenshots, certificates and photos
docs/           The screenshot used in this README
```

## Security

- **No server code**: every page is static, with no server code, database or login, so visitors can't change anything.
- **No secrets** are stored in the code.
- **Security headers** in [`next.config.ts`](next.config.ts) control what the site may load, block other sites from showing it in a frame, and force HTTPS.

## Deploying

The site deploys to Vercel straight from this repository:

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Choose **Add New → Project** and pick `jasper-portfolio`.
3. Click **Deploy**. The default settings work as they are.

Every push to `main` updates the live site.

## Contact

- Email: [limjasper595@gmail.com](mailto:limjasper595@gmail.com)
- GitHub: [@JasperJorquia](https://github.com/JasperJorquia)

---

© 2026 Jasper Lim. All rights reserved.
