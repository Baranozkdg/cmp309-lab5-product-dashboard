# Lab 5 — React Product Dashboard

**Student:** Baran Ozakdag (230408039@st.biruni.edu.tr)

## File organization

```
lab5/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                  React entry point
│   ├── App.jsx                   Root component and state
│   ├── styles.css                Minimal styling
│   └── components/
│       ├── Card.jsx              Layout wrapper using children
│       ├── Product.jsx           Presentational product card (props only)
│       └── ProductList.jsx       Static product array rendered with .map()
└── README.md
```

## How to run

```bash
npm install
npm run dev
# open http://localhost:5173
```

## What the app does

- `App` keeps two pieces of state with `useState`: `showProducts` (boolean) and `name` (string).
- The text input is controlled by `name`, and the greeting renders `Hello, {name}`.
- The button toggles `showProducts` and changes its label between **Show Products** and
  **Hide Products**.
- `ProductList` is rendered only when `showProducts` is true. It owns the static product array
  and renders one `Product` per item using `.map()` and a stable `key={product.id}`.
- `Product` receives `title` and `price` as props and wraps its content in `Card`.
- `Card` only renders its `children` inside a bordered, padded box; it knows nothing about
  products.

## Restrictions respected

- Functional components and `useState` only.
- No `useEffect`, no API calls, no Context, no reducers, no external libraries.
- No direct DOM manipulation; visibility is controlled by state and conditional rendering.

## Challenges

1. **Separating responsibilities.** I had to make sure `ProductList` owns the data and `Product`
   stays completely stateless, while `Card` only cares about layout.
2. **Controlled input.** Using `value={name}` together with `onChange` keeps React as the single
   source of truth for the input.
3. **Toggle label.** The same `showProducts` state controls both conditional rendering and the
   button text, so the UI stays consistent.
4. **Stable keys.** Using each product's `id` instead of the array index keeps React's list
   reconciliation predictable.
