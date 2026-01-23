# CSS Modules - Editing Guide

Since your portfolio uses **CSS Modules** instead of Tailwind CSS, you have complete control over all styling. Here's how to edit and customize the CSS.

## 📁 CSS Files Structure

```
src/
├── styles/
│   └── global.css              # Global variables and base styles
├── components/
│   ├── Header.module.css       # Header component styles
│   ├── Hero.module.css         # Hero section styles
│   ├── About.module.css        # About section styles
│   ├── Projects.module.css     # Projects section styles
│   ├── Skills.module.css       # Skills section styles
│   ├── Experience.module.css   # Experience section styles
│   ├── Contact.module.css      # Contact section styles
│   └── Footer.module.css       # Footer styles
└── App.css                     # Main app styles
```

## 🎨 Understanding CSS Modules

### How They Work
Each `.module.css` file is scoped to its component. This means:
```css
/* Header.module.css */
.header { background: blue; }

/* Footer.module.css */
.header { background: red; }  /* Different! Won't conflict */
```

### Using in Components
```tsx
import styles from './Header.module.css';

<header className={styles.header}>
  {/* Styles apply only here */}
</header>
```

## 🎯 Common Editing Tasks

### 1. Change Colors

**Location: `src/styles/global.css`**

Find the `:root` section:
```css
:root {
  --color-primary: #2563eb;      /* Change primary blue */
  --color-primary-dark: #1e40af;
  --color-accent: #06b6d4;       /* Change accent cyan */
}
```

**Example: Change to purple theme**
```css
:root {
  --color-primary: #9333ea;       /* Purple */
  --color-primary-dark: #7e22ce;  /* Dark purple */
  --color-accent: #ec4899;        /* Pink accent */
}
```

### 2. Modify Spacing

**Location: `src/styles/global.css`**

```css
:root {
  --spacing-sm: 1rem;      /* Small spacing */
  --spacing-md: 1.5rem;    /* Medium spacing */
  --spacing-lg: 2rem;      /* Large spacing */
  --spacing-xl: 3rem;      /* Extra large spacing */
}
```

**Example: Increase all spacing**
```css
--spacing-md: 2rem;  /* Was 1.5rem */
--spacing-lg: 3rem;  /* Was 2rem */
--spacing-xl: 4rem;  /* Was 3rem */
```

### 3. Change Typography

**Location: `src/styles/global.css`**

```css
h1 { font-size: var(--font-size-5xl); }
h2 { font-size: var(--font-size-4xl); }
h3 { font-size: var(--font-size-3xl); }
```

**Example: Make headings bigger**
```css
h1 { font-size: var(--font-size-6xl); }      /* Larger h1 */
h2 { font-size: var(--font-size-5xl); }      /* Larger h2 */
```

### 4. Edit Section Styles

**Make Hero section taller:**
```css
/* src/components/Hero.module.css */
.hero {
  min-height: 120vh;  /* Was 100vh */
  padding: 100px var(--spacing-lg) var(--spacing-2xl) var(--spacing-lg);  /* Increase top padding */
}
```

**Make project cards larger:**
```css
/* src/components/Projects.module.css */
.grid {
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));  /* Was minmax(300px, 1fr) */
  gap: 2rem;  /* Increase gap */
}
```

### 5. Customize Buttons

**Make buttons bigger:**
```css
/* src/components/Hero.module.css */
.ctaPrimary, .ctaSecondary {
  padding: 0.75rem var(--spacing-lg);  /* Bigger padding */
  font-size: var(--font-size-base);    /* Larger text */
  border-radius: 1rem;                 /* More rounded */
}
```

**Change button colors:**
```css
.ctaPrimary {
  background-color: #9333ea;  /* Purple instead of blue */
}

.ctaSecondary {
  color: #9333ea;
  border-color: #9333ea;
}
```

### 6. Modify Shadows

**Location: `src/styles/global.css`**

```css
:root {
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.2);
}
```

**Example: Stronger shadows**
```css
--shadow-md: 0 6px 12px rgba(0, 0, 0, 0.15);  /* Darker */
--shadow-lg: 0 15px 30px rgba(0, 0, 0, 0.3);  /* Much darker */
```

### 7. Change Animations

**Slow down animations:**
```css
/* In component CSS files */
.element {
  transition: all var(--transition-slow);  /* Was var(--transition-normal) */
}
```

**Location: `src/styles/global.css`**
```css
:root {
  --transition-fast: 150ms ease-in-out;
  --transition-normal: 300ms ease-in-out;
  --transition-slow: 500ms ease-in-out;
}
```

## 🔍 Example: Complete Style Customization

### Original (Blue Theme, Default Spacing)
```css
:root {
  --bg-primary: #0a192f;
  --color-primary: #2563eb;
  --color-accent: #06b6d4;
  --spacing-lg: 2rem;
}

.button {
  padding: var(--spacing-sm) var(--spacing-lg);
  background-color: var(--color-primary);
}
```

### Customized (Purple Theme, Larger Spacing)
```css
:root {
  --bg-primary: #1a1a2e;
  --color-primary: #9333ea;
  --color-accent: #f472b6;
  --spacing-lg: 2.5rem;
}

.button {
  padding: 0.75rem var(--spacing-lg);
  background-color: var(--color-primary);
  border-radius: 0.75rem;
  font-weight: 700;
}
```

## 💡 Pro Tips for CSS Editing

### 1. Use Browser DevTools
- Right-click on element → "Inspect"
- Edit CSS in DevTools to test before saving
- See changes instantly

### 2. Mobile-First Approach
Most components include media queries:
```css
@media (max-width: 768px) {
  .header {
    padding: var(--spacing-md) var(--spacing-md);  /* Smaller on mobile */
  }
}
```

### 3. Keep Consistency
Use CSS variables for consistency:
```css
/* Good - Uses variables */
background-color: var(--bg-primary);
padding: var(--spacing-md);

/* Bad - Hardcoded values */
background-color: #0a192f;
padding: 1.5rem;
```

### 4. Hover Effects
Most interactive elements have hover states:
```css
.link:hover {
  color: var(--color-primary);
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
}
```

## 🎨 Color Palette Examples

### Modern Blue
```css
--color-primary: #2563eb;
--color-accent: #06b6d4;
```

### Professional Purple
```css
--color-primary: #7c3aed;
--color-accent: #ec4899;
```

### Tech Green
```css
--color-primary: #10b981;
--color-accent: #34d399;
```

### Warm Orange
```css
--color-primary: #f97316;
--color-accent: #fb923c;
```

## 📐 Common Spacing Values

```css
--spacing-xs: 0.5rem;    /* 8px */
--spacing-sm: 1rem;      /* 16px */
--spacing-md: 1.5rem;    /* 24px */
--spacing-lg: 2rem;      /* 32px */
--spacing-xl: 3rem;      /* 48px */
--spacing-2xl: 4rem;     /* 64px */
```

## 🔧 Editing Workflow

1. **Open CSS file** in VS Code
2. **Find the class** you want to modify
3. **Make changes** to CSS properties
4. **Save the file** (Ctrl+S / Cmd+S)
5. **Check browser** - changes appear instantly (HMR)
6. **Use DevTools** to test variations
7. **Copy working changes** back to the CSS file

## 📝 CSS Properties Quick Reference

### Box Model
```css
.element {
  padding: 1rem;      /* Inside spacing */
  margin: 1rem;       /* Outside spacing */
  border: 1px solid;  /* Border thickness and style */
  border-radius: 0.5rem;  /* Corner roundness */
}
```

### Typography
```css
.text {
  font-size: 1rem;
  font-weight: 600;   /* 400=normal, 600=bold, 700=extra bold */
  line-height: 1.6;   /* Space between lines */
  letter-spacing: 0.05em;  /* Space between letters */
}
```

### Positioning
```css
.element {
  position: absolute;  /* relative, fixed, absolute */
  top: 0;
  left: 0;
  z-index: 10;  /* Stacking order */
}
```

### Flexbox
```css
.container {
  display: flex;
  justify-content: center;  /* Horizontal alignment */
  align-items: center;      /* Vertical alignment */
  gap: 1rem;                /* Space between items */
}
```

### Grid
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */
  gap: 1rem;
}
```

### Shadows
```css
.element {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  /* offsetX offsetY blur spread color */
}
```

## ✨ Advanced Techniques

### Create Gradient
```css
.element {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Add Transition
```css
.element {
  transition: all 300ms ease-in-out;
}

.element:hover {
  transform: scale(1.05);
  background-color: new-color;
}
```

### Media Query (Mobile)
```css
@media (max-width: 768px) {
  .element {
    font-size: 1rem;  /* Smaller on mobile */
  }
}
```

---

**Happy CSS editing! Make the portfolio truly yours! 🎨**
