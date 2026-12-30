# Café Konditorei Wahlen, landing page concept

React, Vite, Tailwind CSS 4 and Motion.

```
npm install
npm run dev
npm run build
```

- `src/content.js`: all text facts, contact details, weekly lunch menus, cakes and history. Add a week to `weeks` and the page shows the right one by date.
- `src/hours.js`: opening hours and holiday exceptions, evaluated in Cologne time.
- `src/index.css`: colours, fonts and shared styles.
- `resources/` (local only, not in git): original images downloaded from cafe-wahlen.de. The page uses the compressed copies in `src/assets/` and `public/`.

The page is set to `noindex` because it is a concept, not the café's official site.
