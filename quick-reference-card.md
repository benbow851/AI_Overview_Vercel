# 🚀 NerdOptimize AI Overview Tracker - Quick Reference Card

## Essential Information at a Glance

---

## 🎨 Brand Colors (Copy-Paste Ready)

```javascript
// Tailwind Config
colors: {
  'navy': '#1d252d',        // 50% - Main backgrounds & text
  'calming-blue': '#4d62a7', // 28% - CTAs & accents
  'smoky-cloud': '#dfe6ef',  // 15% - Secondary backgrounds
  'eggshells': '#d9d4c8',    // 7% - Subtle accents
}
```

```css
/* CSS Variables */
--navy-black: #1d252d;
--calming-blue: #4d62a7;
--smoky-cloud: #dfe6ef;
--eggshells: #d9d4c8;
```

---

## 📝 Typography

```html
<!-- Google Fonts Import -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

```javascript
// Tailwind Config
fontFamily: {
  sans: ['Poppins', 'sans-serif'],
}
```

---

## 🖼️ Logo

```html
<!-- Direct URL -->
<img 
  src="https://nerdoptimize.com/wp-content/uploads/2024/09/main-logo-negative-2048x967.png" 
  alt="NerdOptimize"
  className="h-12 w-auto"
/>
```

---

## 🎯 Design Rules

### Color Usage
- **Text on Navy Black:** Smoky Cloud or White
- **Text on Calming Blue:** White
- **Text on White/Light:** Navy Black or Calming Blue

### Styling
- **Rounded Corners:** `rounded-lg` (8px) or `rounded-xl` (12px)
- **Spacing:** Generous padding (p-4, p-6, p-8)
- **Shadows:** Subtle, use sparingly
- **Transitions:** `transition-all duration-300`

### Typography
- **Headings:** Font weight 600-700
- **Body:** Font weight 400
- **Line Height:** `leading-relaxed` (1.75)

---

## 🔧 Component Patterns

### Button (Primary CTA)
```jsx
<button className="
  bg-calming-blue 
  text-white 
  px-6 py-3 
  rounded-lg 
  font-semibold 
  hover:bg-blue-700 
  transition-all 
  duration-300
  disabled:opacity-50
">
  Search AI Overview
</button>
```

### Input Field
```jsx
<input 
  type="text"
  className="
    w-full 
    px-4 py-3 
    bg-smoky-cloud 
    text-navy 
    rounded-lg 
    border-2 
    border-transparent 
    focus:border-calming-blue 
    focus:outline-none 
    placeholder-gray-500
    transition-all
  "
  placeholder="Enter search query..."
/>
```

### Card Container
```jsx
<div className="
  bg-white 
  rounded-xl 
  p-6 
  border-2 
  border-transparent 
  hover:border-calming-blue 
  transition-all 
  duration-300 
  cursor-pointer
  shadow-sm 
  hover:shadow-md
">
  {/* Card content */}
</div>
```

### Section Container
```jsx
<section className="
  bg-navy 
  rounded-xl 
  p-6 
  border 
  border-smoky-cloud 
  border-opacity-20
">
  {/* Section content */}
</section>
```

---

## 🛠️ Common Utility Classes

```javascript
// Layout
'flex items-center justify-between'
'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'

// Spacing
'space-y-4'    // Vertical spacing between children
'space-x-3'    // Horizontal spacing between children
'gap-4'        // Grid/flex gap

// Text
'text-smoky-cloud'
'text-navy'
'text-calming-blue'
'font-semibold'
'text-lg'
'leading-relaxed'

// Interactive
'hover:bg-opacity-90'
'focus:ring-2 focus:ring-calming-blue'
'transition-all duration-300'
'cursor-pointer'

// Responsive
'hidden md:block'    // Hide on mobile, show on tablet+
'md:text-lg'         // Responsive text size
'sm:px-6 lg:px-8'    // Responsive padding
```

---

## 📡 API Endpoints

### Server
```javascript
// Base URL
const API_BASE = 'http://localhost:5174';

// Search endpoint
GET /api/search?q={query}

// Response structure
{
  ai_overview: {
    text_blocks: [...],
    references: [...]
  }
}
```

### SerpAPI
```javascript
// First request
const url = 'https://serpapi.com/search.json';
const params = {
  api_key: process.env.SERPAPI_KEY,
  engine: 'google',
  q: query,
  json_restrictor: 'ai_overview'
};

// Second request (if page_token exists)
const secondParams = {
  api_key: process.env.SERPAPI_KEY,
  engine: 'google_ai_overview',
  page_token: response.ai_overview.page_token
};
```

---

## 📦 Package Dependencies

### Server
```json
{
  "express": "^4.18.2",
  "dotenv": "^16.3.1",
  "cors": "^2.8.5",
  "node-fetch": "^3.3.2"
}
```

### Client
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "vite": "^5.0.0",
  "tailwindcss": "^3.4.0",
  "autoprefixer": "^10.4.16",
  "postcss": "^8.4.32"
}
```

---

## 🎨 Complete Component Template

```jsx
import React from 'react';

const ComponentName = ({ prop1, prop2 }) => {
  return (
    <div className="
      bg-white 
      rounded-xl 
      p-6 
      border-2 
      border-transparent 
      hover:border-calming-blue 
      transition-all 
      duration-300
    ">
      <h3 className="
        text-navy 
        text-xl 
        font-semibold 
        mb-4
      ">
        Section Title
      </h3>
      
      <p className="
        text-gray-700 
        leading-relaxed 
        mb-4
      ">
        Content text here
      </p>
      
      <button className="
        bg-calming-blue 
        text-white 
        px-4 py-2 
        rounded-lg 
        font-medium 
        hover:bg-blue-700 
        transition-all 
        duration-300
      ">
        Action Button
      </button>
    </div>
  );
};

export default ComponentName;
```

---

## 🔍 Testing Queries

Use these to test AI Overview responses:

```
- "what is seo"
- "how to optimize website"
- "best practices content marketing"
- "what makes a good crm"
- "google search algorithms"
- "link building strategies"
```

---

## ⚡ Quick Commands

```bash
# Start server
cd server && npm run dev

# Start client
cd client && npm run dev

# Install all dependencies
npm run install:all

# Build for production
cd client && npm run build

# Test API directly
curl "http://localhost:5174/api/search?q=what+is+seo"
```

---

## 🐛 Quick Debugging

### Server Issues
```bash
# Check if server is running
curl http://localhost:5174/api/search?q=test

# Check environment variables
cd server && cat .env

# View server logs
cd server && npm run dev
```

### Client Issues
```bash
# Clear Vite cache
cd client && rm -rf node_modules/.vite

# Rebuild Tailwind
cd client && npm run build

# Check proxy configuration
cd client && cat vite.config.js
```

---

## 📐 Responsive Breakpoints

```javascript
// Tailwind default breakpoints
sm: '640px',   // Mobile landscape
md: '768px',   // Tablet
lg: '1024px',  // Desktop
xl: '1280px',  // Large desktop
2xl: '1536px'  // Extra large desktop
```

---

## ✅ Pre-Flight Checklist

Before starting development:
- [ ] SerpAPI key obtained
- [ ] Node.js 16+ installed
- [ ] Cursor IDE ready
- [ ] Brand guidelines reviewed
- [ ] Logo URL accessible
- [ ] Git repository initialized

---

## 🎯 Phase Order

1. **Phase 1:** Project Setup & Server
2. **Phase 2:** Client Setup & Branding
3. **Phase 3:** Header & Search Components
4. **Phase 4:** Content Rendering
5. **Phase 5:** References & Polish
6. **Phase 6:** Advanced Features
7. **Phase 7:** Deployment
8. **Phase 8:** Testing

---

## 💡 Pro Tips

1. **Use Cursor Composer** for multi-file changes
2. **Test each phase** before moving to the next
3. **Commit frequently** with descriptive messages
4. **Keep components small** and focused
5. **Follow brand guidelines** strictly
6. **Use semantic HTML** for accessibility
7. **Add PropTypes** or TypeScript for type safety
8. **Document as you go** with JSDoc comments

---

## 🆘 Getting Help

If you encounter issues:

1. Check the main guide for detailed instructions
2. Review the troubleshooting section
3. Verify all environment variables are set
4. Check the browser console for errors
5. Verify API responses with curl or Postman
6. Ensure all dependencies are installed
7. Clear cache and rebuild

---

**Quick Access to Full Guide:** `nerdoptimize-ai-overview-tracker-guide.md`

---

*Keep this card handy while developing! 🚀*
