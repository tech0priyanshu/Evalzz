# Setup Guide

Step-by-step instructions to get the **Compound Landing Page Clone** running on your local machine.

---

## Prerequisites

Make sure the following are installed on your system before proceeding:

| Tool | Minimum Version | Check Command | Download |
|------|----------------|---------------|----------|
| **Node.js** | v18.0.0+ | `node -v` | [nodejs.org](https://nodejs.org/) |
| **npm** | v9.0.0+ (ships with Node) | `npm -v` | Included with Node.js |
| **Git** | Any recent version | `git --version` | [git-scm.com](https://git-scm.com/) |

> **Tip:** We recommend using the **LTS** (Long Term Support) version of Node.js.

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Evalzz
```

Replace `<repository-url>` with the actual URL of this repository.

### 2. Install Dependencies

```bash
npm install
```

This will install:
- **vite** — lightning-fast build tool and dev server
- **gsap** — professional-grade animation library (GSAP + ScrollTrigger)

---

## Running Locally

### Development Server (with Hot Reload)

```bash
npm run dev
```

This starts the Vite development server. Open your browser and navigate to:

```
http://localhost:5173/
```

The page will **automatically reload** whenever you save changes to any file.

> **Network Access:** To access from other devices on your network (e.g. testing on a phone), run:
> ```bash
> npx vite --host
> ```
> Then use the **Network** URL shown in the terminal.

### Production Build

To generate an optimised production bundle:

```bash
npm run build
```

Output will be placed in the `dist/` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

This serves the `dist/` folder at `http://localhost:4173/`.

---

## Project Structure

```
Evalzz/
├── index.html                  # Main HTML file (all sections)
├── package.json                # Project metadata & dependencies
├── vite.config.js              # Vite build configuration
├── public/
│   └── favicon.svg             # SVG favicon
└── src/
    ├── main.js                 # Entry point — imports & boots all modules
    ├── style.css               # Global styles, design tokens, component CSS
    └── modules/
        ├── navigation.js       # Navbar scroll, mobile menu, active links
        ├── dashboard.js        # Hero dashboard tab switching
        ├── usecases.js         # Use-case panel switching
        ├── pricing.js          # Monthly / Annual pricing toggle
        ├── faq.js              # FAQ accordion
        └── animations.js       # GSAP + ScrollTrigger animations
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot module replacement |
| `npm run build` | Build the project for production (output in `dist/`) |
| `npm run preview` | Preview the production build locally |

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic page structure |
| **CSS3** | Styling via custom properties (design tokens), responsive layouts, animations |
| **JavaScript (ES Modules)** | Interactivity, DOM manipulation, module system |
| **Vite** | Dev server, hot reload, production bundling |
| **GSAP + ScrollTrigger** | Scroll-triggered animations, card tilt effects, counter animations |
| **Google Fonts (Inter)** | Typography — loaded via CDN in `index.html` |

---

## Browser Compatibility

Tested and working on:

- ✅ Google Chrome (latest)
- ✅ Mozilla Firefox (latest)
- ✅ Microsoft Edge (latest)
- ✅ Safari (latest)
- ✅ Mobile Chrome (Android)
- ✅ Mobile Safari (iOS)

---

## Troubleshooting

### `npm install` fails

- Make sure you're using **Node.js v18+**. Run `node -v` to check.
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```
  On Windows (PowerShell):
  ```powershell
  Remove-Item -Recurse -Force node_modules, package-lock.json
  npm install
  ```

### Port 5173 is already in use

Vite will automatically try the next available port. If you want a specific port:

```bash
npx vite --port 3000
```

### Fonts not loading

The project uses Google Fonts via CDN. Make sure you have an active internet connection on first load. After caching, the fonts work offline.

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-change`)
3. Commit your changes (`git commit -m "Add my change"`)
4. Push to the branch (`git push origin feature/my-change`)
5. Open a Pull Request

---

## License

This project is a clone built for educational and evaluation purposes.  
Original design by [Firdavs Abdunazarov](https://www.firdavs.xyz/).
