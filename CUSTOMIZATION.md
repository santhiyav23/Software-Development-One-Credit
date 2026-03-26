# Portfolio Website - Customization Guide

This guide will help you personalize the portfolio website with your own information and branding.

## 🎨 Color Customization

### Quick Color Change Method

Edit `css/style.css` and update the CSS variables in the `:root` selector:

```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --primary-dark: #4f46e5;       /* Darker variant */
    --secondary-color: #ec4899;    /* Accent color */
    --accent-color: #f97316;       /* Additional accent */
    --text-dark: #1f2937;          /* Main text color */
    --text-light: #6b7280;         /* Secondary text */
    --bg-light: #f9fafb;           /* Light background */
    --bg-white: #ffffff;           /* White background */
}
```

### Theme Suggestions

#### Professional Blue
```css
--primary-color: #0066cc;
--secondary-color: #003d99;
--accent-color: #0099ff;
```

#### Vibrant Purple
```css
--primary-color: #7c3aed;
--secondary-color: #d946ef;
--accent-color: #ec4899;
```

#### Modern Tech
```css
--primary-color: #1e40af;
--secondary-color: #0d47a1;
--accent-color: #00bcd4;
```

#### Warm Orange
```css
--primary-color: #ea580c;
--secondary-color: #f97316;
--accent-color: #ff6b35;
```

---

## 📝 Content Customization

### 1. Update Hero Section

**File**: `index.html` (Lines ~110-125)

```html
<h1 class="hero-title">Hi, I'm <span class="highlight">YOUR NAME</span></h1>
<p class="hero-subtitle">Your Professional Title</p>
<p class="hero-description">
    Your tagline or professional statement
</p>
<p class="key-strength">💡 Your Key Strength</p>
```

### 2. Update Contact Information

**File**: `index.html` (Multiple locations)

Find and replace:
- `Santhiya V` → Your name
- `santhiya191@gmail.com` → Your email
- `9432166628` → Your phone
- `Thiruvarur` → Your location

Use Find & Replace (Ctrl+H or Cmd+H) for efficiency.

### 3. Update Education Section

**File**: `index.html` (Lines ~240-290)

```html
<h3>Your Degree Name</h3>
<p class="institution">Your University Name</p>
<p class="specialization">Your Specialization</p>
<span class="duration">2023 - 2027</span>
<span class="grade">CGPA: <strong>3.8</strong></span>
```

### 4. Update Skills Section

**File**: `index.html` (Lines ~320-400)

To modify skill proficiency:
```html
<div class="skill-card">
    <div class="skill-name">Skill Name</div>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 85%;" data-percentage="85"></div>
    </div>
    <span class="skill-percentage">85%</span>
</div>
```

Change the `width` and `data-percentage` values to match your proficiency.

### 5. Update Experience Section

**File**: `index.html` (Lines ~410-440)

```html
<h3 class="job-title">Your Job Title</h3>
<span class="company-name">Company Name</span>
<span>September 2023 - Present</span>
<p class="job-description">
    Description of your role, responsibilities, and achievements
</p>
<div class="experience-skills">
    <span class="skill-tag">Technology</span>
    <span class="skill-tag">Another Tech</span>
</div>
```

### 6. Update Projects Section

**File**: `index.html` (Lines ~460-520)

```html
<div class="project-card">
    <div class="project-header">
        <span class="project-category">Category</span>
    </div>
    <div class="project-content">
        <h3 class="project-title">Project Name</h3>
        <p class="project-description">
            Project description and what you built/learned
        </p>
        <div class="project-features">
            <span class="feature-tag">Technology</span>
        </div>
    </div>
</div>
```

### 7. Update Certifications

**File**: `index.html` (Lines ~540-570)

```html
<div class="certification-card">
    <h3 class="cert-title">Certification Name</h3>
    <p class="cert-issuer">Issuing Organization</p>
    <p class="cert-date">2024</p>
</div>
```

### 8. Update Footer

**File**: `index.html` (Lines ~620-650)

```html
<div class="footer-section">
    <h4>Santhiya V</h4>
    <p>Your Professional Tagline</p>
</div>

<div class="social-links">
    <a href="https://github.com/yourprofile" class="social-link">GitHub</a>
    <a href="https://linkedin.com/in/yourprofile" class="social-link">LinkedIn</a>
    <a href="https://twitter.com/yourprofile" class="social-link">Twitter</a>
</div>
```

---

## 🖼️ Adding Images & Media

### Add Profile Picture

1. Place your image in `assets/` folder
2. Add to About section:
```html
<img src="assets/profile.jpg" alt="Santhiya V" class="profile-image">
```

### Add Project Screenshots

```html
<div class="project-media">
    <img src="assets/project-screenshot.jpg" alt="Project Screenshot">
</div>
```

### Add Background Images

Edit `css/style.css` and add:
```css
.hero {
    background-image: url('assets/hero-bg.jpg');
    background-size: cover;
    background-position: center;
}
```

---

## 🎬 Animation Customization

### Adjust Animation Speed

**File**: `css/style.css`

```css
/* Global transition duration */
--transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Modify keyframe duration */
@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
/* Change animation-duration from 0.8s to your preferred value */
.hero-text {
    animation: slideInUp 1.2s ease-out; /* Change 1.2s */
}
```

### Disable Specific Animations

Add `animation: none;` to any class:
```css
.skill-progress {
    animation: expandWidth 0s; /* Disables animation */
}
```

### Adjust Canvas Particle Count

**File**: `js/script.js` (Line ~28)

```javascript
const particleCount = 50; // Change this number
```

Lower values (20-30) = faster performance
Higher values (60-80) = more visual density

---

## 📱 Responsive Design Adjustment

### Change Mobile Breakpoint

**File**: `css/style.css` (Line ~790)

```css
@media (max-width: 768px) {  /* Change 768px to your preferred breakpoint */
    /* Mobile styles */
}
```

---

## 🔤 Typography Customization

### Change Font Family

**File**: `css/style.css` (Line ~28)

```css
body {
    font-family: 'Your Font', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

### Import Custom Fonts

Add to HTML `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&display=swap" rel="stylesheet">
```

Then use in CSS:
```css
body {
    font-family: 'Poppins', sans-serif;
}
```

---

## 🔧 JavaScript Customization

### Modify Form Submission Behavior

**File**: `js/script.js` (Lines ~210-240)

Current behavior opens an email client. To add backend submission:

```javascript
// Add your API endpoint
const apiEndpoint = 'https://your-backend.com/api/contact';

// Fetch request
fetch(apiEndpoint, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, message })
})
.then(response => response.json())
.then(data => {
    showNotification('Message sent successfully!', 'success');
})
.catch(error => {
    showNotification('Error sending message', 'error');
});
```

### Add Google Analytics

**File**: `index.html` (Before closing `</head>` tag)

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Add Custom Tracking

**File**: `js/script.js` (Lines ~420-430)

```javascript
// Uncomment and modify for Google Analytics
// gtag('event', action, {
//     'event_category': category,
//     'event_label': label
// });
```

---

## 🌐 SEO Customization

### Update Meta Tags

**File**: `index.html` (Lines ~5-8)

```html
<meta name="description" content="Your professional summary for search results">
<meta name="keywords" content="Your skills, programming languages, technologies">
<meta name="author" content="Your Name">
```

### Update Open Graph Tags

Add to `<head>`:
```html
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your professional summary">
<meta property="og:image" content="assets/og-image.jpg">
<meta property="og:url" content="https://your-portfolio-domain.com">
```

---

## 🎯 Brand Customization

### Change Logo Letter

**File**: `css/style.css` (Line ~80)

```css
.logo-letter {
    content: "S"; /* Change to your initial */
}
```

Or in `index.html`:
```html
<span class="logo-letter">Y</span>our Name
```

### Change Favicon

Replace the SVG in `index.html` (Line ~11) with your own:
```html
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
```

---

## ✅ Common Customization Checklist

- [ ] Update all instances of your name
- [ ] Add your email and phone
- [ ] Update education details
- [ ] Add your skills and proficiency levels
- [ ] Update work experience
- [ ] Add your projects
- [ ] Update certifications
- [ ] Add social media links
- [ ] Change color scheme if desired
- [ ] Add profile picture
- [ ] Update favicon
- [ ] Customize animations
- [ ] Test on mobile devices
- [ ] Deploy to hosting service

---

## 🚀 Performance Optimization Tips

1. **Compress Images**: Use tools like TinyPNG or ImageOptim
2. **Minimize CSS/JS**: Use minification tools
3. **Lazy Loading**: Add `loading="lazy"` to images
4. **Caching**: Enable browser caching on your hosting
5. **CDN**: Consider using a CDN for assets

---

## 📞 Support

For detailed questions about customization, refer to:
- CSS documentation: https://developer.mozilla.org/en-US/docs/Web/CSS
- JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- HTML: https://developer.mozilla.org/en-US/docs/Web/HTML

---

**Happy customizing! Make this portfolio truly yours! 🎨**
