# Profile Card Component - Stage 0 Task

A responsive, accessible, and colorful profile card component built with semantic HTML, modern CSS, and vanilla JavaScript.

## 🎯 Project Overview

This project fulfills all requirements for the HNG Internship Stage 0 task, featuring a profile card with dynamic time display, avatar upload functionality, social links, hobbies, and dislikes sections.

## ✨ Features

- **Semantic HTML5**: Uses proper semantic tags (`<article>`, `<section>`, `<nav>`, `<figure>`)
- **Fully Accessible**: Keyboard navigable, screen reader friendly, proper ARIA labels
- **Responsive Design**: Works beautifully on mobile, tablet, and desktop
- **Colorful Modern UI**: Vibrant gradients and smooth animations
- **Dynamic Time**: Real-time millisecond timestamp updates every second
- **Avatar Upload**: Change profile photo dynamically
- **All Required data-testid Attributes**: Ready for automated testing

## 📋 Requirements Checklist

✅ Profile card root container — `data-testid="test-profile-card"`  
✅ Name — `data-testid="test-user-name"`  
✅ Biography — `data-testid="test-user-bio"`  
✅ Current time (ms) — `data-testid="test-user-time"`  
✅ Avatar image — `data-testid="test-user-avatar"`  
✅ Social links list — `data-testid="test-user-social-links"`  
✅ Individual social links — `data-testid="test-user-social-{network}"`  
✅ Hobbies — `data-testid="test-user-hobbies"`  
✅ Dislikes — `data-testid="test-user-dislikes"`  
✅ Semantic HTML tags throughout  
✅ Responsive at all breakpoints  
✅ Keyboard accessible with visible focus states  
✅ Opens social links in new tab with `rel="noopener noreferrer"`

## 🗂️ File Structure

```
project-root/
│
├── index.html          # Main HTML file with semantic structure
├── styles.css          # Enhanced colorful CSS with gradients
├── script.js           # Vanilla JavaScript for functionality
├── Image/
│   └── TJ1.png        # Profile avatar image
└── README.md          # This file
```

## 🚀 Local Setup

1. **Clone or Download** the repository
2. **Ensure file structure** is maintained (especially the `Image/` folder)
3. **Open `index.html`** directly in a web browser
   - No build process required
   - No dependencies to install
   - Pure HTML/CSS/JavaScript

## 🎨 Design Highlights

### Color Scheme
- **Purple Gradients**: Primary card and header
- **Pink/Red Gradients**: Upload button
- **Blue Gradients**: Bio section and hobbies
- **Orange/Peach Gradients**: Time display
- **Yellow Gradients**: Dislikes section
- **Mint/Pink Gradients**: Social links

### Responsive Breakpoints
- **Mobile** (< 600px): Vertical stack layout
- **Tablet** (600px - 899px): Two-column lists
- **Desktop** (900px+): Grid layout with avatar on left

### Accessibility Features
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Visible focus indicators
- Alt text for images
- High contrast text

## 🧪 Testing

All elements include the required `data-testid` attributes for automated testing:

```javascript
// Example test queries
document.querySelector('[data-testid="test-profile-card"]');
document.querySelector('[data-testid="test-user-name"]');
document.querySelector('[data-testid="test-user-bio"]');
document.querySelector('[data-testid="test-user-time"]');
document.querySelector('[data-testid="test-user-avatar"]');
document.querySelector('[data-testid="test-user-social-links"]');
document.querySelector('[data-testid="test-user-social-twitter"]');
document.querySelector('[data-testid="test-user-hobbies"]');
document.querySelector('[data-testid="test-user-dislikes"]');
```

## 💻 Key Technical Implementations

### 1. Time Display
```javascript
// Updates every second with current timestamp in milliseconds
function updateTime() {
    timeElement.textContent = Date.now();
}
setInterval(updateTime, 1000);ip -r profile-card.zip your-folder-name/
```

### 2. Avatar Upload
```javascript
// Creates temporary URL for uploaded image
const imageUrl = URL.createObjectURL(file);
avatarImg.src = imageUrl;
```

### 3. Responsive Grid
```css
/* Desktop layout using CSS Grid */
.profile-card {
    grid-template-columns: 300px 1fr;
    grid-template-areas:
        "avatar header"
        "avatar bio"
        "avatar time"
        "social social"
        "lists lists";
}
```

## 🌐 Deployment
Links
https://tjprofilecardhng.netlify.app/

### Option 1: Netlify
1. Go to [netlify.com](https://www.netlify.com/)
2. Drag and drop your project folder
3. Get instant live URL


## 🔧 Customization

To personalize this card:

1. **Change Profile Info**: Edit text content in `index.html`
2. **Update Avatar**: Replace `Image/TJ1.png` with your photo
3. **Modify Colors**: Adjust gradient values in `styles.css`
4. **Add/Remove Sections**: Follow the semantic HTML pattern
5. **Keep data-testid attributes**: Don't remove or change these!

## 📚 Resources Used

- [MDN HTML Semantics](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [CSS Gradients](https://cssgradient.io/)
- [Web.dev Responsive Design](https://web.dev/responsive-web-design-basics/)

## 👤 Author

**Emmanuel Abel**
- Twitter: [@EmTAbel](https://x.com/EmTAbel)
- LinkedIn: [emmanuel-tjabel](https://linkedin.com/in/emmanuel-tjabel)
- GitHub: [TJ-Abel](https://github.com/TJ-Abel)

## 📄 License

This project is open source and available for educational purposes.

---

Built with ❤️ for HNG Internship Stage 0