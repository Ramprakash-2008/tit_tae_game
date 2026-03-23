# 🚀 RAMPRAKASH R - Portfolio Website

A modern, futuristic dark-themed portfolio website built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## ✨ Features

### 🎨 Design & Theme
- **Dark Theme**: Sleek `#0a0a0a` background with `#1a1a1a` secondary accents
- **Neon Colors**: Vibrant neon green (`#00ff41`) and neon blue (`#0080ff`) gradients
- **Modern UI**: Inspired by premium design systems (prayathana.live, huly.io)
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop

### ✨ Animations & Interactions
- **Fade-in animations** on page load
- **Scroll-triggered animations** for all sections (slide-up, fade-in)
- **Cursor proximity glow effects** on buttons and icons
- **Hover animations**: Scale (1.05), smooth transitions
- **Background particles**: Animated gradient orbs for visual depth
- **Micro-interactions**: Button press effects, input focus animations

### 📦 Components
- **Hero Section**: Large name display with gradient text, role subtitle, skills summary, CTA buttons
- **Skills Section**: 5x grid of programming languages with real icons, neon glow on hover
- **Projects Section**: 2-column grid with project cards, tech stack tags, action buttons
- **Contact Section**: Email, GitHub, and phone contact cards with hover effects
- **Footer**: Simple copyright and build info

### 🎯 Interactive Features
- **Neon Glow Buttons**: Custom button component with cursor-tracking proximity glow
- **Skill Cards**: Hover effects with icon scaling and color transitions
- **Project Cards**: Responsive cards with category badges and tech stacks
- **Custom Cursor Tracking**: React hook (`useCursorTracker`) for distance-based glow intensity

## 🛠️ Tech Stack

```json
{
  "framework": "Next.js 16.2 + TypeScript",
  "styling": "Tailwind CSS 3.4",
  "animations": "Framer Motion 11",
  "icons": "React Icons (Font Awesome, Simple Icons, Feather)",
  "build": "Turbopack",
  "deployment": "Vercel-ready"
}
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles & animations
├── components/
│   ├── Hero.tsx            # Hero section with animations
│   ├── Skills.tsx          # Skills grid section
│   ├── SkillCard.tsx       # Individual skill card
│   ├── Projects.tsx        # Projects grid section
│   ├── ProjectCard.tsx     # Individual project card
│   ├── Contact.tsx         # Contact section
│   ├── Button.tsx          # Reusable button with glow
│   └── index.ts            # Component exports
├── hooks/
│   └── useCursorTracker.ts # Custom hook for cursor tracking
├── lib/
│   └── constants.ts        # Portfolio data & information
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ / npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/Ramprakash-2008/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# Navigate to http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

## 📝 Customization

### Update Personal Information
Edit `lib/constants.ts`:
```typescript
export const PERSONAL_INFO = {
  name: "Your Name",
  email: "your@email.com",
  github: "https://github.com/yourusername",
  phone: "9876543210",
};
```

### Add New Projects
Update `PROJECTS` array in `lib/constants.ts`:
```typescript
{
  id: 5,
  title: "Your Project Title",
  description: "Project description",
  technologies: ["Tech1", "Tech2"],
  category: "Category",
  github: "https://github.com/...",
  demo: "https://...",
}
```

### Modify Colors
Edit `tailwind.config.ts` or `app/globals.css`:
```typescript
--neon-green: #00ff41;
--neon-blue: #0080ff;
```

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#0a0a0a` | Primary background |
| Secondary | `#1a1a1a` | Cards, sections |
| Neon Green | `#00ff41` | Highlights, gradients |
| Neon Blue | `#0080ff` | Buttons, interactive |
| Text Primary | `#ffffff` | Main text |
| Text Secondary | `#b0b0b0` | Subtext, secondary |

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ⚡ Performance Optimizations

- ✅ Static generation with Next.js
- ✅ CSS-in-Tailwind for minimal bundle size
- ✅ Image optimization with Next.js Image
- ✅ Code splitting with dynamic imports
- ✅ SEO metadata with OpenGraph tags

## 🔗 Contact & Links

- **Email**: rramp762008@gmail.com
- **GitHub**: https://github.com/Ramprakash-2008
- **Phone**: 9790602008

## 📄 License

Built with ❤️ by Claude Code

---

**Last Updated**: March 2026
**Status**: ✅ Production Ready
