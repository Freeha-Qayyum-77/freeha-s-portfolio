# Freeha Qayyum, portfolio

Next.js 16, React 19, TypeScript 7, Tailwind CSS 4 and Motion.

## Run it on your computer

1. Install Node.js from https://nodejs.org (the LTS version, 20.9 or newer).
2. Open this folder in VS Code, then open the terminal with Ctrl + `
3. Run these two commands:

```
npm install
npm run dev
```

4. Open http://localhost:3000. The page updates when you save a file.

## Change the content

| To change | Open |
| --- | --- |
| Intro, skills, tools, experience, contact links | `data/site.ts` |
| Projects and More designs | `data/projects.ts` |
| Colours | the top of `app/globals.css` |
| Your photo | replace `public/freeha-portrait.jpg` |
| Project images | `public/work` |

To add a project, put its images in `public/work`, then copy a project block in
`data/projects.ts` and change the text. The numbering, its page and the next and
previous links are made for you.

## Put it online with Vercel

1. Create a new repository on GitHub and push this folder to it:

```
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin YOUR-REPOSITORY-ADDRESS
git push -u origin main
```

2. On https://vercel.com choose Add New, then Project, and import the repository.
3. Press Deploy. No settings need changing.

Every push to `main` after that updates the live site.

## Check it before you publish

```
npm run typecheck
npm run build
```
