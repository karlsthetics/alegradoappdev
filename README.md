# Professional Portfolio Website

A modern, clean, and highly professional personal portfolio website built with React.js, TypeScript, and CSS Modules. This portfolio showcases skills, projects, and experience with a polished, corporate-level aesthetic.

## 🛠️ Tech Stack

- **Framework**: React.js with TypeScript
- **Build Tool**: Vite
- **Styling**: CSS Modules
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme Management**: React Context API

## 🎨 Features

### Design & UX
- ✨ Clean, minimal, and professional design
- 🌓 Dark/Light mode toggle (dark mode by default)
- 📱 Fully responsive across desktop, tablet, and mobile
- 🎯 Smooth scrolling and subtle animations
- ♿ Keyboard accessible
- 🎨 Professional color palette with blue and cyan accents

### Sections
1. **Header/Navigation** - Fixed header with smooth navigation
2. **Hero Section** - Engaging introduction with CTA buttons
3. **About Me** - Professional summary with tech stack
4. **Projects** - Grid layout showcasing featured projects
5. **Skills** - Categorized skills with progress indicators
6. **Experience** - Timeline-based career progression
7. **Contact** - Contact form and social links
8. **Footer** - Minimal footer with links

## 📦 Installation

1. Navigate to the project directory:
```bash
cd ALEGRADOCSS
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The portfolio will be available at `http://localhost:5173/`

## 🚀 Building for Production

Build the project for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📝 Customization

### Update Personal Information
- **Header Logo**: Edit `src/components/Header.tsx` - change `alex` to your name
- **Hero Section**: Update title, description, and CTA in `src/components/Hero.tsx`
- **About Section**: Modify bio and tech stack in `src/components/About.tsx`
- **Projects**: Update project data in `src/components/Projects.tsx`
- **Skills**: Customize skill categories in `src/components/Skills.tsx`
- **Experience**: Update work history in `src/components/Experience.tsx`
- **Contact**: Update email and social links in `src/components/Contact.tsx`

### Customize Styling
All styling is in CSS Modules, making it easy to edit:
- Global variables: `src/styles/global.css`
- Component styles: `src/components/*.module.css`

### Color Palette
Modify the CSS variables in `src/styles/global.css`:
- Primary colors: `--color-primary`, `--color-primary-dark`
- Accent colors: `--color-accent`, `--color-accent-light`
- Background: `--bg-primary`, `--bg-secondary`, `--bg-tertiary`
- Text: `--text-primary`, `--text-secondary`, `--text-tertiary`

## 🎯 Project Structure

```
src/
├── components/         # Reusable components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── *.module.css   # Component styles
├── context/           # React Context
│   └── ThemeContext.tsx
├── styles/           # Global styles
│   └── global.css
├── App.tsx           # Main app component
├── main.tsx          # Entry point
└── index.css         # Global setup
```

## 🌟 Key Features

- **Responsive Design**: Mobile-first approach with collapsible navigation
- **Theme Toggle**: Easy dark/light mode switching with smooth transitions
- **Smooth Animations**: Subtle Framer Motion animations on scroll
- **Performance**: Optimized images and lazy loading
- **Accessibility**: High contrast, keyboard navigation support
- **SEO-Friendly**: Semantic HTML structure
- **Professional Look**: Corporate-level aesthetic with consistent spacing

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips for Best Results

1. **Replace placeholder images** with actual photos
2. **Update all contact information** with your real details
3. **Add real project links** to GitHub and live demos
4. **Customize the color palette** to match your brand
5. **Test on mobile devices** to ensure responsiveness
6. **Update meta tags** in `index.html` for better SEO

## 🤝 Contributing

Feel free to customize and extend this portfolio template for your needs!

---

**Created with ❤️ using React, TypeScript, and CSS Modules**
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
