# towerlab-web

Website for TowerLab, a studio and plugin that makes Roblox Studio tools and plugins.

Built with Astro and Tailwind CSS. The site is static.

## Develop

```sh
npm install
npm run dev
```

`npm run build` writes the site to `dist/`. `npm run preview` serves that build locally.

## Deploy

Just push to `main` and hit Deploy on the dashboard.

~~Pushes to `prod` build the site and deploy it to GitHub Pages (`acdev.app`). Pushes to `main` do not deploy. `./deploy.sh` merges `main` into `prod` and pushes.~~
