# Professional Portfolio Website

A modern, clean, and highly professional personal portfolio website built with React.js, TypeScript, and Tailwind CSS.

## Features

✨ **Modern Design**
- Clean, minimal aesthetic with professional styling
- Dark mode (enabled by default) with smooth theme transitions
- Responsive design for desktop, tablet, and mobile
- Smooth animations using Framer Motion

🎨 **Sections**
- **Hero** - Engaging introduction with call-to-action buttons
- **About** - Professional summary with tech stack highlights
- **Projects** - Grid-based project showcase with links
- **Experience** - Timeline of work experience and education
- **Contact** - Contact form and social links
- **Navigation** - Sticky header with dark mode toggle

📱 **Responsive**
- Mobile-first approach
- Collapsible navigation menu
- Touch-friendly buttons and spacing
- Optimized for all screen sizes

🚀 **Performance**
- Lazy loading animations
- Optimized components
- SEO-friendly meta tags
- Modern build setup with Vite

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will start at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Customization

### Update Personal Information
- Edit the content in `src/components/Hero.tsx`
- Update skills in `src/components/About.tsx`
- Add your projects in `src/components/Projects.tsx`
- Update experience in `src/components/Experience.tsx`
- Configure contact info in `src/components/Contact.tsx`

### Colors
Customize the color palette in `tailwind.config.js`:
- Primary colors: Shades of blue
- Accent colors: Cyan/teal highlights
- Background: Dark navy (#0A192F) by default

### Theme
The dark mode is enabled by default. Users can toggle between dark and light modes using the button in the navigation.

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   └── index.ts
├── context/
│   └── ThemeContext.tsx
├── App.tsx
├── main.tsx
├── index.css
└── vite-env.d.ts
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this template for your portfolio!
