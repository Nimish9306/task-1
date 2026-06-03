# Nimish Agarwal - Professional Portfolio

A premium, modern dark-themed responsive portfolio website for Nimish Agarwal, a Full-Stack Developer and Engineering student.

## Features

### Design & Aesthetics
- **Premium Dark Theme**: Sophisticated dark mode with cyan, purple, and blue gradients
- **Glassmorphism Effects**: Modern frosted glass UI components with backdrop blur
- **Gradient Animations**: Smooth animated gradient text and backgrounds
- **Custom Animations**: 
  - Fade-in and slide-up animations on scroll
  - Floating gradient orbs in the background
  - Typewriter effect on hero tagline
  - Hover glow effects on interactive elements
  - Bounce animations on scroll indicators

### Responsive Design
- **Mobile-First Approach**: Optimized for mobile (320px+), tablets (640px+), and desktop (1024px+)
- **Hamburger Menu**: Responsive navigation with mobile drawer
- **No Horizontal Scrolling**: All content fits perfectly on any screen size
- **Touch-Friendly**: Large buttons and interactive elements optimized for touch devices
- **Flexible Layouts**: CSS Grid and Flexbox for adaptive layouts

### Performance Optimized
- **Lighthouse Targets**: 90+ scores for Performance, Accessibility, Best Practices, and SEO
- **Image Optimization**: Next.js Image component for automatic optimization
- **Code Splitting**: Automatic by Next.js for faster page loads
- **CSS Animations**: GPU-accelerated transforms for smooth 60fps animations
- **Lazy Loading**: Components load on demand

### Accessibility
- **WCAG AA Compliance**: Proper color contrast, semantic HTML, ARIA labels
- **Keyboard Navigation**: Full support for keyboard-only navigation
- **Screen Reader Friendly**: Semantic markup with proper heading hierarchy
- **Focus Visible**: Clear focus states for keyboard users
- **Alt Text**: Descriptive alt text for all images

### SEO Optimized
- **Meta Tags**: Comprehensive metadata with Open Graph and Twitter cards
- **Structured Data**: JSON-LD schema markup for Person, WebSite, and BreadcrumbList
- **Sitemap**: XML sitemap for search engine crawling
- **Robots.txt**: Proper robot directives for search engines
- **Responsive Meta Viewport**: Mobile-friendly viewport configuration

### Sections
1. **Hero Section**: Animated name, gradient tagline, CTA buttons
2. **About Me**: Professional bio with stats (projects, skills, experience)
3. **Skills**: Categorized technology skills (Frontend, Backend, Languages, Tools)
4. **Projects**: Featured projects with descriptions, tech stack, and demo/GitHub links
5. **Education**: Bachelor of Engineering details and specializations
6. **Contact**: Contact information and functional contact form
7. **Footer**: Quick links, social media, and copyright

## Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS v4 + Custom CSS animations
- **UI Components**: shadcn/ui (pre-installed)
- **Icons**: Lucide React
- **Font**: Geist (default Next.js font)
- **Analytics**: Vercel Analytics
- **Hosting**: Vercel (recommended)

## Installation

### Prerequisites
- Node.js 18+ or pnpm 8+

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd portfolio

# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
# Create optimized production build
pnpm build

# Run production build locally
pnpm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with metadata and schemas
│   ├── page.tsx                # Main portfolio page
│   └── globals.css             # Global styles and animations
├── components/
│   ├── navbar.tsx              # Responsive navigation with hamburger menu
│   ├── section-title.tsx        # Reusable section heading component
│   ├── skill-card.tsx           # Interactive skill/tech badge
│   ├── project-card.tsx         # Project showcase card
│   ├── contact-form.tsx         # Contact form with validation
│   ├── footer.tsx               # Footer with links
│   └── schema.tsx               # JSON-LD structured data schemas
├── public/
│   ├── robots.txt               # SEO robots directive
│   └── sitemap.xml              # XML sitemap for search engines
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Project dependencies
```

## Customization

### Update Personal Information
Edit `app/page.tsx` to update:
- Name and contact information
- Skills and technologies
- Project descriptions and links
- Education details

### Update Contact Information
In `components/footer.tsx` and `app/page.tsx`:
- Email address
- Phone number
- Social media links (LinkedIn, GitHub)

### Modify Colors & Theme
Edit `app/globals.css` to change:
- Dark theme colors in `:root` section
- Gradient colors for cyan, purple, blue palette
- Animation speeds and easing functions

### Deploy to Vercel

The easiest way to deploy is using Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel

# Set up custom domain in Vercel dashboard
```

Alternative: Connect your GitHub repository to Vercel for automatic deployments on push.

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS Safari 12+, Chrome Mobile 90+

## Performance Metrics

### Lighthouse Scores (Target)
- **Performance**: 90+
- **Accessibility**: 90+
- **Best Practices**: 90+
- **SEO**: 90+

### Core Web Vitals
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID/INP** (Interaction to Next Paint): < 200ms
- **CLS** (Cumulative Layout Shift): < 0.1

## Animations & Effects

### Scroll Animations
- Fade-in and slide-up effects on elements
- Triggered when elements enter viewport
- GPU-accelerated for smooth performance

### Background Effects
- Floating gradient orbs with canvas-based animation
- Subtle moving particles creating depth
- Responsive to viewport size

### Interactive Effects
- Glow effects on hover
- Scale transforms on buttons
- Border color transitions
- Shadow enhancements on interaction

## Features Highlights

### Responsive Navigation
- Desktop: Full horizontal nav bar with links
- Mobile: Hamburger menu with slide-down drawer
- Smooth transitions between states
- Active link highlighting

### Contact Form
- Client-side form validation
- Success/error states
- Accessible form inputs with focus states
- Form field styling with glassmorphism

### Project Cards
- Hover animation with border and shadow effects
- Tech stack badges
- Call-to-action buttons (Demo, Code)
- Responsive image placeholders

## SEO Checklist

- ✅ Meta tags (title, description, keywords)
- ✅ Open Graph tags for social sharing
- ✅ Twitter card configuration
- ✅ Structured data (JSON-LD schemas)
- ✅ Sitemap.xml for crawling
- ✅ Robots.txt for crawler directives
- ✅ Responsive meta viewport
- ✅ Mobile-friendly design
- ✅ Fast page loads
- ✅ Semantic HTML structure

## Future Enhancements

- [ ] Blog section with markdown support
- [ ] Dark/Light mode toggle
- [ ] Multi-language support
- [ ] Real project images/videos
- [ ] Email integration for contact form
- [ ] Analytics dashboard
- [ ] Case studies for projects
- [ ] Testimonials section

## License

MIT License - feel free to use this portfolio as a template for your own.

## Support

For issues or questions, please open an issue on GitHub.

---

**Built with ❤️ using Next.js, Tailwind CSS, and modern web technologies**
