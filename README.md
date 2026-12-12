# Learn Engineering

Free, practical lessons on software engineering and machine learning. Built with [Astro Starlight](https://starlight.astro.build) and hosted on GitHub Pages.

Live site: https://suhaskumar04.github.io/learn-engineering/

## Develop

```sh
npm install
npm run dev      # http://localhost:4321/learn-engineering/
npm run build    # production build into ./dist
```

## Add a lesson

1. Add the lesson to `src/data/roadmap.ts` (it shows as "coming soon" until the file exists).
2. Copy `templates/lesson.md` into `src/content/docs/<topic>/<slug>.md`.
3. Fill in the frontmatter (`title`, `description`, `level`, `prerequisites`, `sidebar.order`).
4. Remove `draft: true` when it's ready, then push to `main`. GitHub Actions deploys automatically.

Math: `$inline$` and `$$block$$` (KaTeX).

## Add a topic

Create `src/content/docs/<new-topic>/` and add a sidebar group in `astro.config.mjs`:

```js
{ label: 'System Design', items: [{ autogenerate: { directory: 'system-design' } }] }
```

## License

- Lesson content (`src/content/`): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- Code: MIT (see `LICENSE`)
