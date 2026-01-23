# 🚀 Quick Start Guide

## What You Have

A professional, modern portfolio website with:
- ✅ Dark/Light mode toggle
- ✅ Fully responsive design
- ✅ Smooth animations
- ✅ CSS Modules (easy to edit)
- ✅ All sections included
- ✅ Production-ready code

## 🎯 Get Started in 3 Steps

### Step 1: View Your Portfolio
The dev server is running! Open your browser:
```
http://localhost:5173/
```

### Step 2: Edit Your Information
Edit these files to add YOUR content:

**Quick Edit Checklist:**
- [ ] `src/components/Header.tsx` - Your name
- [ ] `src/components/Hero.tsx` - Your title and bio
- [ ] `src/components/About.tsx` - About you and tech stack
- [ ] `src/components/Projects.tsx` - Your projects
- [ ] `src/components/Skills.tsx` - Your skills
- [ ] `src/components/Experience.tsx` - Your work history
- [ ] `src/components/Contact.tsx` - Your email and social links

### Step 3: Customize Colors
Edit `src/styles/global.css` to change the color scheme:

```css
:root {
  --color-primary: #2563eb;      /* Change this blue */
  --color-accent: #06b6d4;       /* And this cyan */
}
```

## 📁 File Structure Overview

```
ALEGRADOCSS/
├── src/
│   ├── components/             # All page sections
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── *.module.css       # Component styles
│   │
│   ├── context/
│   │   └── ThemeContext.tsx    # Dark/light mode logic
│   │
│   ├── styles/
│   │   └── global.css          # Color variables & base styles
│   │
│   ├── App.tsx                 # Main app component
│   └── main.tsx                # Entry point
│
├── README.md                   # Full documentation
├── CUSTOMIZATION_GUIDE.md      # How to customize
├── CSS_EDITING_GUIDE.md        # CSS tips and tricks
└── package.json                # Dependencies

```

## 🎨 Most Important Files to Edit

### 1. Content Files
- `src/components/Hero.tsx` - Title and intro
- `src/components/About.tsx` - Bio and skills
- `src/components/Projects.tsx` - Your projects
- `src/components/Skills.tsx` - Skills and levels
- `src/components/Experience.tsx` - Work history
- `src/components/Contact.tsx` - Email and social

### 2. Style Files
- `src/styles/global.css` - Colors, fonts, spacing
- `src/components/*.module.css` - Section-specific styles

### 3. Configuration Files
- `src/context/ThemeContext.tsx` - Theme toggle logic

## 💻 Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run lint
```

## 🎨 Quick Color Changes

**Want a different color scheme? Edit this section in `src/styles/global.css`:**

```css
:root {
  /* Current: Blue & Cyan */
  --color-primary: #2563eb;
  --color-accent: #06b6d4;
  
  /* Change to Purple & Pink */
  /* --color-primary: #9333ea;
     --color-accent: #ec4899; */
  
  /* Or Green & Teal */
  /* --color-primary: #059669;
     --color-accent: #10b981; */
}
```

Just uncomment the color set you like!

## 📱 Test Responsiveness

1. Open your portfolio in browser
2. Press `F12` to open Developer Tools
3. Click the mobile device icon (top-left of DevTools)
4. Test on different screen sizes

✅ Looks good on all devices!

## ✍️ Edit Content Example

### Change Hero Title

**File: `src/components/Hero.tsx`**

Find this:
```tsx
<motion.h1 className={styles.title}>
  Full-Stack Developer & Creative Problem Solver
</motion.h1>
```

Change to:
```tsx
<motion.h1 className={styles.title}>
  Your Title Here
</motion.h1>
```

Save the file → **Changes appear instantly** ⚡

## 🎯 Next Steps

1. **Edit Content** - Make it personal
2. **Add Images** - Put your photos in `public/` folder
3. **Update Links** - Add real GitHub/LinkedIn/etc URLs
4. **Pick Colors** - Change the color scheme to match YOU
5. **Build** - Run `npm run build` when ready
6. **Deploy** - Push to Vercel, Netlify, or GitHub Pages

## 🚀 Deployment

When you're ready to go live:

```bash
# Build for production
npm run build

# Then deploy the 'dist' folder to:
# - Vercel (automatic)
# - Netlify (drag & drop)
# - GitHub Pages (github-pages branch)
# - Any web host
```

## 📞 Get Help

**Having issues?** Check these files:
- `README.md` - Complete documentation
- `CUSTOMIZATION_GUIDE.md` - How to customize
- `CSS_EDITING_GUIDE.md` - CSS tips
- Component files - Inline comments

## 🎉 You're Ready!

Your professional portfolio is **ready to use and customize**.

Start editing files and watch changes appear instantly in your browser!

---

**Questions? Check the guides or dive into the source code - it's well-commented! 💪**
