# ✅ TaskFlow: Tailwind CSS Landing Page

A modern SaaS landing page for a task-management app (demo brand), styled entirely with **Tailwind CSS** utility classes.

🔗 **Live demo:** https://mamoonaehsan3-bit.github.io/tailwind-landing-page/

## Features

- **Dark mode** with Tailwind's `darkMode: "class"` strategy, saved in localStorage
- Custom theme in `tailwind.config` (brand colours, font)
- Responsive layout with `sm:` / `md:` / `lg:` breakpoints and a mobile menu
- Interactive task preview card with a live progress bar
- Feature cards and pricing plans rendered from JavaScript data
- Monthly / yearly pricing switch (`aria-checked` variant styling)
- FAQ accordion using `<details>` and Tailwind's `group-open:` variant
- Email sign-up form with validation
- Gradient text, blur glow and hover animations

## Tailwind techniques shown

`flex` / `grid` layouts · responsive prefixes · `dark:` variants · `group` and `group-open:` · `aria-checked:` variants · `backdrop-blur` · `bg-clip-text` gradients · arbitrary values like `h-[500px]`

## Notes

This demo uses the Tailwind Play CDN, so it runs without a build step. For production, install Tailwind with the CLI or Vite so unused classes are removed and the CSS file stays small.

## Files

```
tailwind-landing-page/
├── index.html   # markup with Tailwind classes + config
├── script.js    # dark mode, menu, tasks, features, pricing, form
└── README.md
```

## Author

**Mamoona Ehsan**, web developer · [Upwork](https://www.upwork.com/freelancers/~017c877a1e4f47698b)
