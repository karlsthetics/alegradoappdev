# Professional Portfolio Website - Complete Guide

## 🎉 Project Setup Complete!

Your modern, professional portfolio website has been successfully created and is running at `http://localhost:5173/`

## 📋 What's Included

### Components ✨
- **Header** - Navigation with dark/light mode toggle
- **Hero Section** - Eye-catching introduction
- **About Me** - Professional summary
- **Projects** - Showcase of featured work
- **Skills** - Categorized expertise with progress bars
- **Experience** - Career timeline
- **Contact** - Contact form and social links
- **Footer** - Copyright and links

### Technologies 🛠️
- React 18 with TypeScript
- Vite for fast development
- CSS Modules for scoped styling
- Framer Motion for animations
- Lucide Icons for professional icons
- Context API for theme management

## 🎨 Customization Guide

### 1. Update Your Information

#### Personal Details
**File: `src/components/Header.tsx`**
```tsx
const logo = 'alex'; // Change to your name
```

**File: `src/components/Hero.tsx`**
```tsx
<motion.h1 className={styles.title}>
  Your Title Here
</motion.h1>
```

#### Contact Information
**File: `src/components/Contact.tsx`**
```tsx
// Update email
href="mailto:your@email.com"

// Update social media links
<a href="https://github.com/yourname">
<a href="https://linkedin.com/in/yourname">
<a href="https://twitter.com/yourname">
```

### 2. Modify Colors & Theme

**File: `src/styles/global.css`**
```css
:root {
  /* Dark mode colors (default) */
  --bg-primary: #0a192f;        /* Main background */
  --color-primary: #2563eb;      /* Primary blue */
  --color-accent: #06b6d4;       /* Cyan accent */
  
  /* Add more custom colors here */
}

html.light {
  /* Light mode colors */
  --bg-primary: #ffffff;
  --text-primary: #1f2937;
  /* ... etc */
}
```

### 3. Update Content Sections

#### About Section
**File: `src/components/About.tsx`**
- Replace the bio paragraphs
- Update tech stack items in the techStack array

#### Projects
**File: `src/components/Projects.tsx`**
```tsx
const projects: Project[] = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Project description',
    tech: ['React', 'Node.js'],
    github: 'https://github.com/username/project',
    live: 'https://project-url.com',
  },
  // Add more projects
];
```

#### Skills
**File: `src/components/Skills.tsx`**
```tsx
const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      // Add more skills
    ],
  },
  // Add more categories
];
```

#### Experience
**File: `src/components/Experience.tsx`**
```tsx
const experiences: ExperienceItem[] = [
  {
    id: 1,
    position: 'Your Job Title',
    company: 'Company Name',
    date: '2023 - Present',
    description: 'Job description',
    achievements: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3',
    ],
  },
  // Add more experiences
];
```

### 4. Add Your Profile Image

1. Add your image to `public/` folder
2. Update About section with image path

**File: `src/components/About.tsx`**
```tsx
<motion.div className={styles.image}>
  <img src="/your-image.jpg" alt="Profile" />
</motion.div>
```

**Update CSS: `src/components/About.module.css`**
```css
.image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-lg);
}
```

## 🎯 CSS Customization Examples

### Change Primary Color Theme
**File: `src/styles/global.css`**
```css
:root {
  --color-primary: #7c3aed;      /* Purple */
  --color-primary-dark: #6d28d9;
  --color-accent: #ec4899;       /* Pink */
}
```

### Adjust Spacing
```css
:root {
  --spacing-lg: 2.5rem;  /* Increase spacing */
  --spacing-xl: 3.5rem;
}
```

### Modify Typography
```css
h1 {
  font-size: var(--font-size-6xl);  /* Make headings bigger */
}
```

### Change Border Radius
```css
:root {
  --radius-lg: 1.5rem;  /* More rounded corners */
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized `dist` folder ready for deployment.

### Deploy to Popular Platforms

#### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm run build
# Drag and drop the dist folder to Netlify
```

#### GitHub Pages
1. Update `vite.config.ts`:
```ts
export default defineConfig({
  base: '/repository-name/',
  ...
})
```
2. Build and push to gh-pages branch

## 🔧 Development Tips

### Add More Sections
Create a new component in `src/components/`:
```tsx
// src/components/Blog.tsx
import React from 'react';
import { motion } from 'framer-motion';
import styles from './Blog.module.css';

const Blog: React.FC = () => {
  return (
    <section id="blog" className={styles.blog}>
      {/* Content here */}
    </section>
  );
};

export default Blog;
```

Then add to `App.tsx`:
```tsx
import Blog from './components/Blog';

// Inside JSX
<Blog />
```

### Customize Animations
Modify Framer Motion variants in each component:
```tsx
const itemVariants = {
  hidden: { opacity: 0, x: -50 },  // Adjust values
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: 'easeOut' },  // Adjust timing
  },
};
```

### Add Smooth Scroll to Sections
Navigation links already support smooth scrolling:
```tsx
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
```

## 📱 Responsive Design Testing

The portfolio is fully responsive. Test on:
- Desktop (1920px, 1440px, 1024px)
- Tablet (768px, 820px)
- Mobile (375px, 480px, 667px)

Use browser DevTools:
- Press `F12` to open DevTools
- Click device toolbar icon for responsive testing

## 🎨 Advanced Customization

### Add Gradient Backgrounds
**In component CSS:**
```css
.section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Create Custom Hooks
**File: `src/hooks/useCustomHook.ts`**
```ts
import { useState } from 'react';

export const useCustomHook = () => {
  // Your hook logic
};
```

### Add Scroll Animations
Framer Motion's `whileInView` triggers animations when elements become visible:
```tsx
<motion.div
  whileInView="visible"
  initial="hidden"
  variants={variants}
  viewport={{ once: true, amount: 0.5 }}
>
  Content animates when in view
</motion.div>
```

## ✅ Performance Optimization

- Images are lazy-loaded
- CSS is modular and scoped
- Animations use GPU acceleration
- Code splitting via Vite

## 🐛 Troubleshooting

### Dev Server Not Starting
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Styles Not Applying
- Ensure CSS Module file names end with `.module.css`
- Check import statement: `import styles from './Component.module.css'`
- Use `className={styles.className}` (not string)

### Animations Not Smooth
- Check if Framer Motion is installed: `npm list framer-motion`
- Verify viewport settings in `whileInView`
- Check browser hardware acceleration

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Framer Motion](https://www.framer.com/motion/)
- [CSS Modules](https://github.com/css-modules/css-modules)
- [TypeScript](https://www.typescriptlang.org/)

## 🎓 Next Steps

1. **Personalize**: Update all content with your information
2. **Add Images**: Replace placeholder images
3. **Test**: Use DevTools to test responsiveness
4. **Deploy**: Choose a deployment platform
5. **Share**: Add meta tags and share your portfolio!

## 💡 Pro Tips

- Keep descriptions concise and impactful
- Use consistent formatting and spacing
- Test on actual devices, not just browser
- Update portfolio regularly with new projects
- Monitor analytics after deployment
- Get feedback from peers

---

**Your portfolio is ready to impress! 🚀**

For more help, refer to component source files and inline comments.
