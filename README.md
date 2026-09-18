# Chandru Srinivasan — Solutions Strategist Portfolio

A sleek, responsive portfolio website showcasing solutions strategy, systems engineering, published research, machine learning projects, and media production.

Built with **Next.js 16**, **React 19**, **Tailwind CSS**, and **Lucide Icons**.

---

## 🚀 Features

- **Modern Responsive Design**: Dynamic multi-theme switcher (Midnight, Daylight, Cyberpunk, Emerald, Sunset, Arctic Ocean) with smooth ambient glow and glassmorphism styling.
- **Direct Resume Viewing & Download**: Interactive modal PDF preview and direct download of latest CV (`Srinivasan CHANDRU - CV.pdf`).
- **Interactive Contact Form**: Integrated with **Web3Forms** for instant email notifications with HTML5 validation, honeypot spam protection, and loading/success/error alerts.
- **Projects & Research Showcase**: Filterable portfolio items, architecture highlights, metrics, and academic paper references.
- **Performance & SEO Optimized**: Prerendered static pages, OpenGraph tags, semantic hierarchy, and accessible controls.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **Library**: React 19
- **Styling**: Tailwind CSS v4 & Vanilla CSS Custom Properties
- **Icons**: [Lucide React](https://lucide.dev/)
- **Contact Backend**: [Web3Forms](https://web3forms.com/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory (or configure in the Vercel dashboard):

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=fcd083de-069e-49f2-b3f9-469a998f0771
```

*(See `.env.example` for reference).*

---

## 💻 Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Production Build

```bash
# Run ESLint checks
npm run lint

# Build optimized production bundle
npm run build

# Start production server locally
npm run start
```
