# Bhavyam Sharma - Portfolio Website

A modern, responsive portfolio website for Bhavyam Sharma, a professional video and photo editor. This website showcases skills, portfolio work, and provides a contact form for potential clients.

## 🌟 Features

### Design & User Experience
- **Modern & Clean Design**: Minimalist aesthetic with professional appeal
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Engaging scroll animations and hover effects
- **Interactive Elements**: Portfolio filtering, modal galleries, and form validation

### Sections
1. **Hero Section**: Eye-catching introduction with gradient background and floating shapes
2. **About Section**: Professional introduction with statistics showcase
3. **Skills Section**: Interactive skill cards with progress bars and icons
4. **Portfolio Section**: Filterable gallery with hover effects and modal view
5. **Contact Section**: Working contact form with social media links
6. **Navigation**: Smooth scrolling navigation with active section highlighting

### Technical Features
- **Pure HTML/CSS/JavaScript**: No frameworks required
- **Modern CSS**: Flexbox, Grid, CSS animations, and gradients
- **Intersection Observer API**: For scroll-triggered animations
- **Form Validation**: Client-side validation with user feedback
- **Modal System**: Portfolio item expansion functionality
- **Mobile Navigation**: Hamburger menu for mobile devices

## 🚀 Quick Start

1. **Download/Clone** the project files to your local machine
2. **Open** `index.html` in your web browser
3. **Customize** the content to match your personal information

## 📁 File Structure

```
bhavyam-portfolio/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎨 Customization Guide

### Personal Information
Edit the following sections in `index.html`:

#### Hero Section
```html
<h1 class="hero-name">Your Name</h1>
<p class="hero-subtitle">Your Profession</p>
<p class="hero-description">Your tagline</p>
```

#### About Section
- Update the about text paragraphs
- Modify statistics (projects completed, years experience, etc.)

#### Skills Section
- Change skill titles and descriptions
- Adjust progress bar percentages in `data-width` attributes
- Replace Font Awesome icons

#### Portfolio Section
- Replace placeholder images with your actual work
- Update project titles and descriptions
- Add real video/image links for modal functionality

#### Contact Section
- Update contact information (email, phone, location)
- Replace social media links with your profiles

### Color Scheme
The website uses a purple-blue gradient theme. To change colors, modify these CSS variables in `styles.css`:

```css
/* Primary colors */
#6366f1 (Indigo)
#8b5cf6 (Purple)
#667eea (Light Blue)
#764ba2 (Dark Purple)
```

### Fonts
The website uses **Poppins** font from Google Fonts. To change:
1. Update the Google Fonts link in `index.html`
2. Change `font-family: 'Poppins'` in `styles.css`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔧 Advanced Customization

### Adding New Portfolio Items
1. Copy an existing `.portfolio-item` div
2. Update the image source and alt text
3. Change the category (`data-category="video"` or `data-category="photo"`)
4. Update project title and description

### Modifying Animations
- Scroll animations are controlled by the Intersection Observer in `script.js`
- CSS animations can be modified in the `@keyframes` sections
- Transition delays can be adjusted for staggered effects

### Form Integration
To connect the contact form to a backend service:
1. Replace the form submission simulation in `script.js`
2. Add your form handler endpoint
3. Update the success/error handling as needed

## 🌐 Browser Support

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **Internet Explorer**: Not supported (uses modern CSS features)

## 📋 Performance Tips

1. **Optimize Images**: Compress portfolio images for faster loading
2. **Lazy Loading**: Consider adding lazy loading for portfolio images
3. **CDN**: Use CDN links for Font Awesome and Google Fonts
4. **Minification**: Minify CSS and JavaScript for production

## 🎯 SEO Optimization

The website includes basic SEO elements:
- Semantic HTML structure
- Meta viewport tag for mobile
- Descriptive alt texts for images
- Proper heading hierarchy

For better SEO, consider adding:
- Meta description and keywords
- Open Graph tags for social sharing
- Schema markup for professional information

## 🚀 Deployment

### GitHub Pages
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in repository settings
4. Your site will be available at `https://username.github.io/repository-name`

### Netlify
1. Drag and drop the project folder to Netlify
2. Your site will be deployed instantly with a custom URL

### Traditional Web Hosting
1. Upload all files to your web server
2. Ensure `index.html` is in the root directory
3. Access your domain to view the site

## 🤝 Contributing

Feel free to fork this project and customize it for your own use. If you make improvements that could benefit others, pull requests are welcome!

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 📞 Support

If you need help customizing this portfolio or have questions, feel free to reach out!

---

**Built with ❤️ for creative professionals**
