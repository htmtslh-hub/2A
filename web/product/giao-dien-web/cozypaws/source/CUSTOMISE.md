# Customising CozyPaws

All styles and components live in two primary files:
- `src/index.css` — Font family definitions (`.font-serif-display`, `Inter`), original mint utility selectors and current blush `#F6E8EB` canvas overrides, 9 custom keyframe animation classes, and `.delay-100`–`.delay-1200` stagger utilities.
- `src/App.tsx` — Header navigation, `ASSETS` dictionary, three responsive hero layouts (Desktop `lg+`, Tablet `md–lg`, Mobile `<md`), and interactive quick-shop/review modals.

---

## 1. Updating Image & Logo URLs

In `src/App.tsx`, update the `ASSETS` object at the top of the file:

```tsx
const ASSETS = {
  logo: 'https://your-cdn.example.com/logo.svg',
  avatar: 'https://your-cdn.example.com/avatar.png',
  productCard: 'https://your-cdn.example.com/cat-house.png',
  videoCard: 'https://your-cdn.example.com/review-card.png',
  bottomLeft: 'https://your-cdn.example.com/pet-left.png',
  bottomCenter: 'https://your-cdn.example.com/pet-center.png',
  bottomRight: 'https://your-cdn.example.com/pet-right.png',
} as const;
```

## 2. Changing Colours

Edit the scoped color overrides at the end of `src/index.css`:
- Canvas `#F6E8EB`, main ink/action `#4B303C`, hover `#674956`.
- Brown accent `#73513D`, hover `#5C3E2D`; normal rating star fill/stroke use the same accent.
- Existing Tailwind utility spellings in `src/App.tsx` are preserved as selectors. Their displayed colors are remapped by the overrides; keep the selector spelling and update its value.
- Keep existing alpha values, photo assets, typography and animations unchanged.

## 3. Adjusting Stagger Timings & Keyframes

In `src/index.css`, modify the keyframe definitions (`wordPop`, `photoReveal`, `slideInLeft`, `slideInRight`, `scaleIn`, `fadeUp`) or change the `.delay-100` through `.delay-1200` classes attached to elements in `src/App.tsx`.
