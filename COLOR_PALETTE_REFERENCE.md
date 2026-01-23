# CSS Color & Design Variables Reference

## 📌 How to Use CSS Variables

All colors and design tokens are defined in `src/styles/global.css`. You can use them throughout your CSS files:

```css
.element {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-md);
}
```

## 🎨 Current Color Palette

### Dark Mode (Default)
```css
:root {
  /* Backgrounds */
  --bg-primary: #0a192f;      /* Main background (dark navy) */
  --bg-secondary: #0f2744;    /* Secondary background */
  --bg-tertiary: #1a3a52;     /* Tertiary background */
  
  /* Text Colors */
  --text-primary: #e4e6eb;    /* Main text (light) */
  --text-secondary: #8892b0;  /* Secondary text (gray) */
  --text-tertiary: #495670;   /* Tertiary text (darker gray) */
  
  /* Brand Colors */
  --color-primary: #2563eb;   /* Main blue */
  --color-primary-dark: #1e40af; /* Dark blue (hover) */
  --color-accent: #06b6d4;    /* Cyan accent */
  --color-accent-light: #22d3ee; /* Light cyan */
  
  /* Borders */
  --border-color: #233554;    /* Border color */
}
```

### Light Mode
```css
html.light {
  /* Backgrounds */
  --bg-primary: #ffffff;      /* White */
  --bg-secondary: #f9fafb;    /* Very light gray */
  --bg-tertiary: #f3f4f6;     /* Light gray */
  
  /* Text Colors */
  --text-primary: #1f2937;    /* Dark gray text */
  --text-secondary: #6b7280;  /* Medium gray */
  --text-tertiary: #9ca3af;   /* Light gray */
  
  /* Brand Colors remain the same */
  --color-primary: #2563eb;
  --color-accent: #0891b2;
  
  /* Borders */
  --border-color: #e5e7eb;    /* Light borders */
}
```

## 🔄 Spacing Scale

```css
:root {
  --spacing-xs: 0.5rem;    /* 8px */
  --spacing-sm: 1rem;      /* 16px */
  --spacing-md: 1.5rem;    /* 24px - most common */
  --spacing-lg: 2rem;      /* 32px - section spacing */
  --spacing-xl: 3rem;      /* 48px - large sections */
  --spacing-2xl: 4rem;     /* 64px - hero sections */
}
```

## 📝 Typography Scale

```css
:root {
  --font-size-xs: 0.75rem;     /* 12px */
  --font-size-sm: 0.875rem;    /* 14px - labels */
  --font-size-base: 1rem;      /* 16px - body text */
  --font-size-lg: 1.125rem;    /* 18px - large text */
  --font-size-xl: 1.25rem;     /* 20px - subheadings */
  --font-size-2xl: 1.5rem;     /* 24px - section titles */
  --font-size-3xl: 1.875rem;   /* 30px - medium headings */
  --font-size-4xl: 2.25rem;    /* 36px - large headings */
  --font-size-5xl: 3rem;       /* 48px - hero titles */
}

--line-height-tight: 1.2;      /* Compact lines (headings) */
--line-height-normal: 1.6;     /* Normal (body text) */
--line-height-relaxed: 1.8;    /* Relaxed (descriptions) */
```

## ⏱️ Transitions & Animations

```css
:root {
  --transition-fast: 150ms ease-in-out;   /* Quick hover effects */
  --transition-normal: 300ms ease-in-out; /* Standard animations */
  --transition-slow: 500ms ease-in-out;   /* Slow animations */
}
```

## 🎭 Shadows

```css
:root {
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.2);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.3);
}
```

## 🔲 Border Radius

```css
:root {
  --radius-sm: 0.375rem;   /* 6px - slight rounding */
  --radius-md: 0.5rem;     /* 8px - standard */
  --radius-lg: 0.75rem;    /* 12px - card corners */
  --radius-xl: 1rem;       /* 16px - large radius */
}
```

## 🎨 Pre-made Color Schemes

Ready-to-use color combinations. Just replace the primary and accent colors in `:root`:

### 1. Purple & Pink
```css
:root {
  --color-primary: #9333ea;           /* Purple */
  --color-primary-dark: #7e22ce;      /* Dark purple */
  --color-accent: #ec4899;            /* Pink */
  --color-accent-light: #f472b6;      /* Light pink */
}
```

### 2. Green & Teal
```css
:root {
  --color-primary: #059669;           /* Green */
  --color-primary-dark: #047857;      /* Dark green */
  --color-accent: #14b8a6;            /* Teal */
  --color-accent-light: #2dd4bf;      /* Light teal */
}
```

### 3. Orange & Amber
```css
:root {
  --color-primary: #f97316;           /* Orange */
  --color-primary-dark: #ea580c;      /* Dark orange */
  --color-accent: #f59e0b;            /* Amber */
  --color-accent-light: #fbbf24;      /* Light amber */
}
```

### 4. Red & Rose
```css
:root {
  --color-primary: #dc2626;           /* Red */
  --color-primary-dark: #b91c1c;      /* Dark red */
  --color-accent: #f43f5e;            /* Rose */
  --color-accent-light: #fb7185;      /* Light rose */
}
```

### 5. Indigo & Violet
```css
:root {
  --color-primary: #4f46e5;           /* Indigo */
  --color-primary-dark: #4338ca;      /* Dark indigo */
  --color-accent: #a855f7;            /* Violet */
  --color-accent-light: #c084fc;      /* Light violet */
}
```

### 6. Cyan & Blue
```css
:root {
  --color-primary: #0891b2;           /* Cyan */
  --color-primary-dark: #0e7490;      /* Dark cyan */
  --color-accent: #06b6d4;            /* Light cyan */
  --color-accent-light: #22d3ee;      /* Very light cyan */
}
```

## 🔀 Switching Color Schemes

To change the color scheme:

1. Open `src/styles/global.css`
2. Find the `:root` section
3. Replace the `--color-primary` and `--color-accent` values
4. Example:

```css
/* Before: Blue & Cyan */
:root {
  --color-primary: #2563eb;
  --color-accent: #06b6d4;
}

/* After: Purple & Pink */
:root {
  --color-primary: #9333ea;
  --color-accent: #ec4899;
}
```

4. Save the file
5. Changes appear instantly in browser! ⚡

## 📊 Typography Examples

### Using Size Variables
```css
.heading-large {
  font-size: var(--font-size-5xl);    /* 48px */
  line-height: var(--line-height-tight); /* 1.2 */
}

.body-text {
  font-size: var(--font-size-base);      /* 16px */
  line-height: var(--line-height-normal); /* 1.6 */
}

.small-text {
  font-size: var(--font-size-sm);    /* 14px */
  color: var(--text-secondary);
}
```

## 🎬 Animation Examples

### Quick Hover Effect
```css
.button {
  transition: all var(--transition-fast);
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

### Smooth Transition
```css
.card {
  transition: all var(--transition-normal);
  background-color: var(--bg-secondary);
}

.card:hover {
  background-color: var(--bg-tertiary);
  box-shadow: var(--shadow-lg);
}
```

### Slow Animation
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.element {
  animation: fadeIn var(--transition-slow);
}
```

## 🌈 Creating Custom Colors

Add custom colors to `:root`:

```css
:root {
  /* Existing colors */
  --color-primary: #2563eb;
  
  /* Add custom colors */
  --color-success: #10b981;      /* Green for success */
  --color-warning: #f59e0b;      /* Amber for warning */
  --color-error: #ef4444;        /* Red for error */
  --color-info: #3b82f6;         /* Blue for info */
}
```

Then use them:
```css
.success-message {
  color: var(--color-success);
}

.error-message {
  color: var(--color-error);
}
```

## 📏 Spacing Usage Examples

```css
/* Using spacing variables */
.section {
  padding: var(--spacing-xl);      /* 48px */
  margin-bottom: var(--spacing-lg); /* 32px */
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: var(--spacing-lg) var(--spacing-md);
}

.card {
  padding: var(--spacing-md);
  gap: var(--spacing-sm);
}
```

## 🔍 Finding Variables in Code

All variables can be found in:
- **Main variables**: `src/styles/global.css` (`:root` section)
- **Light mode overrides**: `src/styles/global.css` (`html.light` section)
- **Component styles**: `src/components/*.module.css`

## ✅ Checklist for Customization

- [ ] Choose a color scheme from the pre-made options
- [ ] Update `--color-primary` and `--color-accent` in `global.css`
- [ ] Test the light mode looks good too
- [ ] Adjust spacing if needed for your design
- [ ] Check mobile responsiveness
- [ ] Test all interactive states (hover, active, focus)

## 💡 Best Practices

1. **Always use variables** - Makes updates easy
2. **Keep consistency** - Use the scale provided
3. **Test contrast** - Ensure text is readable
4. **Mobile first** - Design for small screens first
5. **Limit colors** - Use 3-4 main colors max

---

**All variables are centralized for easy customization!** 🎨
