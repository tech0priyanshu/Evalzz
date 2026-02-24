# Compound — AI-Powered eCommerce Analytics (Landing Page Clone)

A pixel-perfect clone of the [Compound](https://compound.framer.ai/) landing page, built entirely with **hand-written code** — no no-code/low-code tools.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat&logo=greensock&logoColor=black)

---

## ✨ Features

- **Pixel-perfect recreation** of all sections: Navbar, Hero, Features (stacking cards), Comparison, Use Cases, Why Us, Pricing, Testimonials, CTA, FAQ, Footer
- **GSAP + ScrollTrigger** for smooth, professional scroll-triggered animations
- **Fully responsive** — optimised for Desktop, Tablet, and Mobile
- **Interactive elements** — dashboard tab switching, pricing toggle (Monthly/Annual), FAQ accordion, card tilt effects, infinite testimonial marquee
- **Dark theme** with purple/indigo gradient accents
- **Modular JS** architecture for clean, maintainable code
- **No frameworks** — pure vanilla HTML, CSS, and JavaScript

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Build Tool | [Vite](https://vite.dev/) |
| Markup | Semantic HTML5 |
| Styling | Vanilla CSS (Custom Properties / Design Tokens) |
| Interactivity | Vanilla ES Modules (JavaScript) |
| Animations | [GSAP](https://gsap.com/) + ScrollTrigger |
| Typography | [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts) |

## 📁 Project Structure

```
├── index.html                  # Main HTML — all sections
├── package.json                # Dependencies (vite + gsap)
├── vite.config.js              # Vite configuration
├── public/
│   └── favicon.svg             # Brand SVG favicon
└── src/
    ├── main.js                 # Entry point — imports & initialises all modules
    ├── style.css               # Complete design system + component styles
    └── modules/
        ├── navigation.js       # Mobile menu, scroll navbar, active link highlighting
        ├── dashboard.js        # Hero chart tab switching
        ├── usecases.js         # Use-case panel switching
        ├── pricing.js          # Monthly ↔ Annual toggle with animated transitions
        ├── faq.js              # FAQ accordion (single-open behaviour)
        └── animations.js       # GSAP ScrollTrigger animations & card tilt effects
```

## 🚀 Quick Start

> For detailed setup instructions, see **[setup.md](./setup.md)**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in your browser
#    → http://localhost:5173/
```

## 📄 License

This project is a clone built for educational purposes. Original design by [Firdavs Abdunazarov](https://www.firdavs.xyz/).
