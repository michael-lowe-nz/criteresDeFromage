# The Cheese Rules 🧀

Michael's cheese preferences as an app, live at https://cheese.michaellowe.nz.

The rules live in [`src/rules.js`](src/rules.js) and score a cheese situation:

- **2** – Liked (Section 1)
- **1** – Tolerated under extreme circumstances (Section 2)
- **0** – Will not be tolerated; prepare the food without the offending cheese (Section 3)

Section 3 overrides everything, then Section 1 beats Section 2.

```bash
npm install
npm run dev     # http://localhost:8080
npm test        # rule tests (node:test)
npm run build   # outputs to build/, deployed by Netlify (see netlify.toml)
```
