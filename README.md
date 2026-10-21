# Ikhlas Qassimi · engineering portfolio

[2027 roadmap](ROADMAP.md)

A dark-first, responsive engineering portfolio built with the Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide, and Three.js. The static export includes the case studies, project imagery, fonts and downloadable résumé.

## Run locally

Use Node.js 22.13 or newer and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The development server reloads edited components automatically.

## Preview the production build

```sh
npm run build
npm run preview
```

Open [localhost:4173](http://127.0.0.1:4173). The preview server serves the production files in `out/` on the loopback interface. Set `PORT` to select a different local port.

To create a portable edition with the same components, interactions and embedded assets, run `npm run standalone` after the production build. Open `dist/index.html` directly in a browser. Project and contact links open their external destinations when selected.

## Publish with GitHub Pages

1. Create or use the public user-site repository `IkhlasQass19/ikhlasqass19.github.io` and place the **contents** of this source directory at its root.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
3. Push to `main` or run **Publish portfolio to GitHub Pages** from the Actions tab. The workflow installs the locked dependencies, builds the site, and deploys `out/`.
4. Open the published URL shown in the deployment summary.

For a prebuilt deployment, extract the **contents** of `github-pages-site.zip` to the repository root, keeping the `_next/` directory and `.nojekyll` file. Select **Deploy from a branch**, choose `main` and `/(root)`, then save. The production export uses site-root asset paths for the personal GitHub Pages domain.

## Edit the portfolio

- `app/` contains the page composition, global styles and site metadata.
- `components/` contains the hero, project case studies, career and contact interfaces.
- `public/` contains images, typefaces, the social preview and the public résumé.
- `scripts/` contains the local HTTP preview and portable HTML builder.

Update the project evidence and contact details in their components, replace the corresponding assets under `public/`, and rebuild. Use a unique page title, canonical URL and social preview if you deploy this project at a different domain.

## Contact form

The default form opens a prefilled email draft. The visitor sends it from their email app. An email address, LinkedIn link and copy-address control also appear in the contact section.

To accept direct submissions, configure an HTTPS form service you control. It must accept a cross-origin JSON POST containing `name`, `email`, and `message`, and return a successful HTTP status after accepting it. Set the public endpoint URL in the GitHub Actions repository variable `NEXT_PUBLIC_CONTACT_ENDPOINT` and rebuild. Use a public submission URL here. Provider credentials belong on the service. The portable HTML edition always uses the email-draft flow.

## Source references

[Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) · [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Tailwind CSS with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
