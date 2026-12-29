# ellistess.com

My portfolio site: projects, experience, and a few too many sparkles.

**Live:** [www.ellistess.com](https://www.ellistess.com/)

## Built with

- [Next.js](https://nextjs.org/) (App Router), React, and TypeScript
- CSS Modules, with a small design system of tokens for color, type, and spacing
- MDX for the project pages
- Vercel for hosting and analytics, and Formspree for the contact form

There's no component library and no animation library. The layout, light and dark themes, and animations are all custom CSS and React.

## A few details

- **Sparkles** are placed to fit each page. Bigger pages get more, and no two run into each other as you scroll.
- **The homepage intro** plays once per visit, and is skipped for anyone who prefers reduced motion.
- **Demo videos** don't download until you press play.
- **The contact form** only requires a message. Name and email are optional.

## Run it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Where things live

| Path | What's there |
| --- | --- |
| `src/app` | Pages, metadata, and the sitemap |
| `src/content/work` | One MDX file per project |
| `src/components` | Layout, page sections, and UI pieces |
| `src/lib` | Site content (experience, publications) and helpers |
| `src/styles/tokens.css` | Design tokens for both themes |

### Adding a project

Add an `.mdx` file to `src/content/work`. The file name becomes the URL, and the details at the top of the file fill in the project card, the page header, and the link preview.

## Contact

[tessellistess@gmail.com](mailto:tessellistess@gmail.com) · [LinkedIn](https://www.linkedin.com/in/ellistess/)
