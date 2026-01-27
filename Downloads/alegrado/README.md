# Professional React Portfolio

A modern, responsive portfolio website built with React and pure CSS. Features dark/light mode toggle, smooth animations, and a user-friendly design.

## Features

✨ **Dark/Light Mode Toggle** - Switch between themes seamlessly
📱 **Fully Responsive** - Works perfectly on all devices
🎨 **Custom CSS** - Easy to edit and customize manually
⚡ **Smooth Animations** - Professional transitions and hover effects
🎯 **Organized Structure** - Clean component-based architecture
📧 **Contact Form** - Functional contact section
🖼️ **Profile Image** - Single placeholder image for your profile

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Projects.jsx
│   ├── Skills.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── styles/
│   ├── globals.css
│   ├── Navbar.css
│   ├── Hero.css
│   ├── About.css
│   ├── Projects.css
│   ├── Skills.css
│   ├── Contact.css
│   └── Footer.css
├── App.jsx
├── App.css
└── index.css
```

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Customization Guide

### Update Your Profile Information

1. **Profile Picture**: Replace the placeholder in `src/components/Hero.jsx`
```jsx
<img src="your-image-url.jpg" alt="Profile" />
```

2. **Name & Tagline**: Edit `src/components/Hero.jsx`
```jsx
<h1>Your Name</h1>
<p className="tagline">Your professional tagline</p>
```

3. **About Section**: Modify `src/components/About.jsx`

4. **Projects**: Update the projects array in `src/components/Projects.jsx`

5. **Skills**: Customize skills in `src/components/Skills.jsx`

6. **Contact Info**: Edit `src/components/Contact.jsx` with your email, phone, and social links

### CSS Customization

All styling is in pure CSS in the `src/styles/` directory. You can easily modify:

- **Colors**: Update CSS variables in `src/styles/globals.css`
- **Fonts**: Change font-family in `src/styles/globals.css`
- **Spacing**: Adjust padding and margins in individual component CSS files
- **Animations**: Edit @keyframes and transitions in component CSS files

### Color Theme Variables

Edit these in `src/styles/globals.css`:
```css
:root {
  --primary-color: #2c3e50;
  --secondary-color: #3498db;
  --accent-color: #e74c3c;
  --text-light: #ecf0f1;
  --text-dark: #2c3e50;
  --bg-light: #f8f9fa;
  --bg-dark: #1a1a1a;
}
```

## Building for Production

```bash
npm run build
```

The optimized files will be in the `dist/` folder.

## Features Explained

- **Navbar**: Sticky navigation with theme toggle button
- **Hero**: Landing section with profile image and CTA button
- **About**: Introduction with mission, approach, and goals
- **Projects**: Showcase your work with technology tags
- **Skills**: Organized skill categories with checkmarks
- **Contact**: Functional form with direct contact information
- **Footer**: Copyright and credits

## Responsive Breakpoints

The portfolio is optimized for:
- Desktop (1200px+)
- Tablet (768px - 1200px)
- Mobile (320px - 768px)

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Tips for Best Results

1. Use a professional profile photo (200x200px recommended)
2. Keep descriptions concise and impactful
3. Update social media links in the contact section
4. Test the form submission functionality
5. Check dark mode appearance on all pages

## License

Free to use and modify for personal portfolios.
