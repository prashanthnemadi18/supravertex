# Supravertex Projects - React + TypeScript

Modern, fully responsive multi-page website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- ⚡ **Multi-Page Application** with React Router
- 🎨 **Fully Responsive** design (mobile, tablet, desktop)
- 🎭 **Smooth Animations** with Framer Motion
- 📱 **5 Complete Pages**: Home, Services, Projects, About, Contact
- 🎯 **TypeScript** for type safety
- 🚀 **Optimized Performance** (104KB gzipped)
- 🎨 **Modern UI/UX** with Tailwind CSS

## 📄 Pages

### 🏠 Home Page
- Hero section with gradient text
- Services preview (3 cards)
- Why Choose Us section
- Featured projects showcase
- Call-to-action section

### 🛠️ Services Page
- 6 detailed service offerings:
  - Web Development
  - Full Stack Development
  - AI & Machine Learning
  - Mobile Apps
  - Data Science
  - Cybersecurity
- Tech stack for each service
- Feature lists

### 📂 Projects Page
- 6 featured projects with:
  - Project name & description
  - Tech stack badges
  - GitHub & Live Demo links
  - Category tags
- Project examples:
  - AgroGuard AI
  - Resume Screening System
  - Portfolio Website
  - E-Commerce Platform
  - Task Management App
  - Data Analytics Dashboard

### 👨‍💻 About Page
- Company story
- Mission & Vision
- Skills showcase with progress bars
- Team statistics
- Core values

### 📞 Contact Page
- Contact form (Name, Email, Phone, Message)
- Contact information cards
- Quick contact buttons (WhatsApp, Phone)
- Social media links
- Interactive UI

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM v6
- **Icons**: React Icons
- **Build Tool**: Vite
- **Deployment**: Vercel

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Via Vercel CLI**:
```bash
npm install -g vercel
vercel login
vercel --prod
```

2. **Via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel auto-detects Vite settings
   - Click Deploy

### Deploy to Netlify

```bash
npm run build
# Upload the 'dist' folder to Netlify
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx           # Navigation with routing
│   ├── Footer.tsx           # Footer with links
│   └── ModernBackdrop.tsx   # Animated background
├── pages/
│   ├── Home.tsx             # Landing page
│   ├── Services.tsx         # Services showcase
│   ├── Projects.tsx         # Portfolio
│   ├── About.tsx            # About us
│   └── Contact.tsx          # Contact form
├── App.tsx                  # Router setup
├── main.tsx                 # Entry point
└── index.css                # Global styles
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#6366F1',      // Indigo
  secondary: '#06B6D4',    // Cyan
  accent: '#8B5CF6',       // Purple
}
```

### Content
- **Services**: Edit `src/pages/Services.tsx`
- **Projects**: Edit `src/pages/Projects.tsx`
- **About**: Edit `src/pages/About.tsx`
- **Contact Info**: Edit `src/pages/Contact.tsx` and `src/components/Footer.tsx`

### Logo
Replace `/public/logo.jpeg` with your logo

## 🔗 Navigation

The site uses React Router for client-side routing:
- `/` - Home
- `/services` - Services
- `/projects` - Projects
- `/about` - About
- `/contact` - Contact

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚀 Performance

- Production build: ~327KB JS (104KB gzipped)
- CSS: ~19KB (4.2KB gzipped)
- Optimized images and lazy loading
- Code splitting with React Router

## 📝 License

Private - All Rights Reserved © 2026 Supravertex Projects

## 👥 Contact

- **Phone**: +91 81470 70249, +91 91108 55363
- **Email**: info@supravertex.com
- **Location**: Bangalore, Karnataka, India

## 🙏 Acknowledgments

Built with modern web technologies and best practices for optimal performance and user experience.
