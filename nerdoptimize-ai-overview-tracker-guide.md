# NerdOptimize AI Overview Tracker - Cursor Development Guide

A comprehensive phase-by-phase guide to build an AI Overview tracking tool with NerdOptimize branding using Cursor IDE.

---

## 📋 Project Overview

**Goal:** Build a full-stack application that fetches and displays Google AI Overviews using SerpAPI, styled with NerdOptimize brand guidelines.

**Tech Stack:**
- **Server:** Node.js + Express
- **Client:** React + Vite + Tailwind CSS
- **API:** SerpAPI for Google AI Overview data
- **Branding:** NerdOptimize brand guidelines

---

## 🎨 NerdOptimize Brand Guidelines Summary

### Colors
- **Primary Colors:**
  - Navy Black: `#1d252d`
  - Calming Blue: `#4d62a7`
  - Smoky Cloud: `#dfe6ef`
  - Eggshells: `#d9d4c8`
- **Color Proportions:** 7% Eggshell, 15% Smoky Cloud, 50% Navy Black, 28% Calming Blue

### Typography
- **English:** Poppins (fallback: Noto Sans)
- **Thai:** Mitr (fallback: Noto Thai)

### Design Principles
- Bold, minimal, fresh, cool, creative
- Use rounded corners
- No strokes for mass in icons
- Keep minimalism - focus on few important things
- Best text color on Navy Black: Smoky Cloud or White
- Best text color on Calming Blue: White

### Logo
- URL: `https://nerdoptimize.com/wp-content/uploads/2024/09/main-logo-negative-2048x967.png`

---

## 📁 Project Structure

```
nerdoptimize-ai-overview/
├── README.md
├── server/
│   ├── .env.example
│   ├── .env (your actual keys)
│   ├── package.json
│   └── index.js
├── client/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── App.css
│       ├── components/
│       │   ├── SearchForm.jsx
│       │   ├── BlockRenderer.jsx
│       │   ├── References.jsx
│       │   ├── Citations.jsx
│       │   └── Header.jsx
│       └── assets/
│           └── logo.png
└── .gitignore
```

---

## 🚀 Phase 1: Project Setup & Server Foundation

### Cursor Prompt for Phase 1

```
I want to create a full-stack AI Overview tracking application. Let's start with Phase 1: Project Setup and Server.

PROJECT REQUIREMENTS:
1. Create a new project folder structure with separate "server" and "client" directories
2. Set up an Express.js server that acts as a proxy for SerpAPI
3. Implement a two-step fetch logic:
   - First call: SerpAPI with engine=google & json_restrictor=ai_overview
   - If response contains ai_overview.page_token, make second call with engine=google_ai_overview
4. Create a /api/search endpoint that accepts a query parameter

SERVER SPECIFICATIONS:
- Use Express.js
- Port: 5174 (configurable via .env)
- Environment variables: SERPAPI_KEY, PORT
- Include proper error handling
- Add CORS support for development

FILES TO CREATE:
1. server/package.json with dependencies: express, dotenv, cors, node-fetch
2. server/index.js with the Express server and SerpAPI integration
3. server/.env.example with template for environment variables
4. Root .gitignore to exclude node_modules and .env files

SERPAPI INTEGRATION DETAILS:
- First request URL: https://serpapi.com/search.json
- Parameters: api_key, engine=google, q={query}, json_restrictor=ai_overview
- Second request (if page_token exists): engine=google_ai_overview, page_token={token}
- Return the full ai_overview object with text_blocks and references

Please create all necessary files and show me the complete code.
```

### What to Expect from Phase 1
- Complete Express server with SerpAPI integration
- Environment configuration setup
- Two-step fetch logic for full AI Overview data
- API endpoint ready for testing

### Testing Phase 1
```bash
cd server
npm install
# Add your SERPAPI_KEY to .env
npm run dev
# Test: http://localhost:5174/api/search?q=what+is+seo
```

---

## 🎨 Phase 2: Client Setup with NerdOptimize Branding

### Cursor Prompt for Phase 2

```
Now let's create the React frontend with NerdOptimize branding for Phase 2.

BRANDING REQUIREMENTS (NerdOptimize):
- Primary Colors:
  * Navy Black: #1d252d (50% - main background and text)
  * Calming Blue: #4d62a7 (28% - accents and CTAs)
  * Smoky Cloud: #dfe6ef (15% - secondary backgrounds)
  * Eggshells: #d9d4c8 (7% - subtle accents)
- Typography:
  * Primary: Poppins (Google Fonts)
  * Fallback: system sans-serif
- Design Principles:
  * Bold, minimal, fresh, cool, creative
  * Use rounded corners (rounded-lg, rounded-xl)
  * Clean white space
  * Focus on few important elements
- Logo: https://nerdoptimize.com/wp-content/uploads/2024/09/main-logo-negative-2048x967.png

CLIENT SPECIFICATIONS:
- React 18 + Vite
- Tailwind CSS with custom NerdOptimize theme
- Proxy /api requests to http://localhost:5174

FILES TO CREATE:
1. client/package.json with dependencies: react, react-dom, vite, tailwindcss, autoprefixer, postcss
2. client/vite.config.js with proxy configuration
3. client/tailwind.config.js with NerdOptimize color scheme
4. client/postcss.config.js
5. client/index.html with Poppins font from Google Fonts
6. client/src/main.jsx (React entry point)
7. client/src/App.jsx (main component shell)
8. client/src/App.css with NerdOptimize styling

TAILWIND CONFIGURATION:
Configure custom colors in tailwind.config.js:
- navy: '#1d252d'
- calmingBlue: '#4d62a7'
- smokyCloud: '#dfe6ef'
- eggshells: '#d9d4c8'

Set Poppins as default font family.

APP.JSX STRUCTURE:
- Header with NerdOptimize logo
- Main container with Navy Black background
- Search section with Calming Blue accents
- Results area for AI Overview display
- Use useState for managing query and results
- Implement fetch to /api/search

DESIGN STYLE:
- Clean, minimal layout
- Generous padding and spacing
- Rounded corners on all interactive elements
- Smooth transitions
- Professional yet approachable feel

Please create all files with complete code and styling.
```

### What to Expect from Phase 2
- React app with Vite build system
- Tailwind CSS configured with NerdOptimize colors
- Basic layout with header, search, and results area
- API integration ready

### Testing Phase 2
```bash
cd client
npm install
npm run dev
# Open http://localhost:5173
```

---

## 🧩 Phase 3: Core Components - Search & Header

### Cursor Prompt for Phase 3

```
Let's build the core UI components for Phase 3: Header and SearchForm.

COMPONENT 1: HEADER (client/src/components/Header.jsx)
REQUIREMENTS:
- Display NerdOptimize logo from URL: https://nerdoptimize.com/wp-content/uploads/2024/09/main-logo-negative-2048x967.png
- Navy Black background (#1d252d)
- Logo should be properly sized (max height 50px)
- Add tagline: "AI Overview Tracker" in Smoky Cloud color
- Responsive design (logo size adjusts on mobile)
- Clean, minimal design with proper spacing

STYLING:
- Use flexbox for layout
- Add subtle bottom border in Smoky Cloud with low opacity
- Padding: py-4 px-6
- Logo and tagline side by side on desktop, stacked on mobile

COMPONENT 2: SEARCHFORM (client/src/components/SearchForm.jsx)
REQUIREMENTS:
- Controlled input component with value and onChange props
- Submit button with "Search AI Overview" text
- Loading state with spinner
- Props: query, setQuery, onSubmit, isLoading
- Responsive design

STYLING (NerdOptimize Brand):
- Input field:
  * Background: Smoky Cloud (#dfe6ef)
  * Text: Navy Black
  * Border: 2px Calming Blue on focus
  * Rounded corners (rounded-lg)
  * Placeholder in muted gray
  * Generous padding (py-3 px-4)
- Submit button:
  * Background: Calming Blue (#4d62a7)
  * Text: White
  * Hover: slightly darker blue
  * Disabled state: opacity 50%
  * Rounded corners (rounded-lg)
  * Padding: py-3 px-6
  * Font weight: 600
- Loading spinner: white color rotating icon
- Container: flex layout, gap between elements
- Mobile: Stack vertically, full width buttons

FUNCTIONALITY:
- SearchForm should handle form submission
- Prevent empty searches
- Clear visual feedback for loading state
- Keyboard enter should trigger search

Please create both components with complete styling and functionality.
```

### What to Expect from Phase 3
- Professional header with logo and branding
- Functional search form with loading states
- Fully styled with NerdOptimize colors
- Responsive design

---

## 📝 Phase 4: Content Display - BlockRenderer & Citations

### Cursor Prompt for Phase 4

```
Let's create the content rendering components for Phase 4: BlockRenderer and Citations.

COMPONENT 1: BLOCKRENDERER (client/src/components/BlockRenderer.jsx)
PURPOSE: Render different types of text blocks from AI Overview

BLOCK TYPES TO HANDLE:
1. paragraph - Regular text with citations
2. heading - Section headings
3. list - Bulleted or numbered lists
4. table - Data tables (if present)
5. code - Code snippets (if present)

REQUIREMENTS:
- Accept props: blocks (array of block objects)
- Switch on block.type to render appropriate markup
- For paragraphs: include citation numbers if reference_indexes exists
- For lists: render list items with proper styling
- For headings: use appropriate heading levels (h3, h4)

STYLING (NerdOptimize):
- Paragraphs:
  * Text color: Smoky Cloud on Navy Black background
  * Line height: relaxed (1.75)
  * Margin between paragraphs: 4
  * Font size: base (16px)
- Headings:
  * Color: Calming Blue
  * Font weight: 600
  * Margin top: 6, bottom: 3
  * Font size: lg or xl
- Lists:
  * Disc bullets in Calming Blue
  * Padding left: 6
  * Space between items: 2
  * Text color: Smoky Cloud
- Container:
  * Background: Navy Black
  * Padding: 6
  * Rounded corners: rounded-xl
  * Border: 1px Smoky Cloud with low opacity

COMPONENT 2: CITATIONS (client/src/components/Citations.jsx)
PURPOSE: Display inline citation numbers as superscripts

REQUIREMENTS:
- Accept props: referenceIndexes (array of numbers)
- Render each index as a clickable superscript
- On click, scroll to the reference in the references list
- Style as small blue numbers in brackets

STYLING:
- Superscript: text-xs, text-calming-blue
- Format: [1], [2], [3] with space between
- Hover effect: underline
- Cursor: pointer

INTEGRATION:
- BlockRenderer should use Citations component when rendering paragraphs with reference_indexes
- Pass the reference_indexes array to Citations

Please create both components with proper rendering logic and NerdOptimize styling.
```

### What to Expect from Phase 4
- Dynamic content rendering for all block types
- Inline citation support with click-to-scroll
- Professional typography and spacing
- Proper color scheme throughout

---

## 🔗 Phase 5: References Display & Polish

### Cursor Prompt for Phase 5

```
Let's create the References component and polish the overall UI for Phase 5.

COMPONENT: REFERENCES (client/src/components/References.jsx)
PURPOSE: Display all referenced sources from the AI Overview

REQUIREMENTS:
- Accept props: references (array of reference objects)
- Each reference object has: index, title, link, source, snippet
- Display as a list of cards
- Each card should be clickable to open the source URL
- Add unique ID to each reference for citation scrolling

REFERENCE CARD STRUCTURE:
- Reference number badge (e.g., [1])
- Title (bold, larger)
- Source domain/name (smaller, muted)
- Snippet (2 lines max, truncated with ellipsis)
- External link icon
- Hover effect

STYLING (NerdOptimize):
- Container:
  * Background: Smoky Cloud (#dfe6ef)
  * Padding: 6
  * Rounded corners: rounded-xl
  * Margin top: 8
- Section title:
  * Text: "Referenced Sources"
  * Color: Navy Black
  * Font size: xl
  * Font weight: 700
  * Margin bottom: 4
- Reference cards:
  * Background: White
  * Border: 2px transparent (Calming Blue on hover)
  * Padding: 4
  * Rounded corners: rounded-lg
  * Margin bottom: 3
  * Cursor: pointer
  * Shadow: subtle on hover
  * Transition: all 300ms
- Reference number badge:
  * Background: Calming Blue
  * Text: White
  * Rounded: full
  * Width/Height: 8
  * Center text
  * Font weight: 700
- Title:
  * Color: Navy Black
  * Font size: base
  * Font weight: 600
  * Margin bottom: 1
- Source:
  * Color: Calming Blue
  * Font size: sm
  * Margin bottom: 2
- Snippet:
  * Color: Gray 600
  * Font size: sm
  * Line clamp: 2
  * Line height: relaxed

FUNCTIONALITY:
- Open links in new tab (target="_blank" rel="noopener noreferrer")
- Smooth scroll behavior when clicking citations
- Add ref with id="reference-{index}" to each card

UI POLISH:
1. Add loading skeleton states
2. Empty state when no results
3. Error state with friendly message
4. Smooth transitions throughout
5. Responsive grid for references (1 col mobile, 2 cols tablet, 3 cols desktop)

Please create the References component and update App.jsx with all states and polish.
```

### What to Expect from Phase 5
- Complete references display with cards
- All UI states handled (loading, error, empty)
- Smooth interactions and transitions
- Professional, polished interface

---

## ✨ Phase 6: Advanced Features & Enhancements

### Cursor Prompt for Phase 6

```
Let's add advanced features and enhancements for Phase 6.

FEATURE 1: SEARCH HISTORY
- Store last 5 searches in localStorage
- Display as quick search chips below search bar
- Click to re-run search
- Clear history button

FEATURE 2: EXPORT FUNCTIONALITY
- Export AI Overview as JSON
- Export as formatted text
- Copy to clipboard button
- Download as file option

FEATURE 3: ENHANCED UI
- Add search suggestions as user types (optional)
- Syntax highlighting for code blocks (if present)
- Add animations for results appearing
- Add keyboard shortcuts (/ to focus search, Esc to clear)
- Add dark mode toggle (maintain NerdOptimize colors in dark mode)

FEATURE 4: PERFORMANCE
- Add debouncing to search input
- Implement caching for repeated searches
- Add loading skeleton for better UX
- Lazy load references

FEATURE 5: ANALYTICS
- Track searches in localStorage
- Count total searches
- Display stats (optional)

STYLING ENHANCEMENTS:
- Add subtle background pattern to main area
- Gradient overlays for sections
- Micro-interactions on buttons and cards
- Enhanced hover states
- Loading animations with brand colors

ACCESSIBILITY:
- Proper ARIA labels
- Keyboard navigation
- Focus indicators in Calming Blue
- Screen reader friendly

Please implement these features with proper code organization and NerdOptimize styling.
```

### What to Expect from Phase 6
- Feature-rich application
- Better user experience
- Performance optimizations
- Accessibility improvements

---

## 📦 Phase 7: Deployment & Documentation

### Cursor Prompt for Phase 7

```
Let's prepare the application for deployment and create documentation for Phase 7.

DEPLOYMENT PREPARATION:
1. Build optimization
2. Environment variable handling for production
3. Create production-ready scripts
4. Docker configuration (optional)

FILES TO CREATE/UPDATE:
1. Root README.md with:
   - Project description
   - Setup instructions
   - Environment variables
   - Running locally
   - Building for production
   - API documentation
   - Troubleshooting

2. client/.env.example:
   - VITE_API_URL configuration

3. server/.env.example:
   - SERPAPI_KEY
   - PORT
   - NODE_ENV

4. package.json scripts:
   - Install all dependencies
   - Start both server and client
   - Build client
   - Production server script

5. DEPLOYMENT.md:
   - Vercel deployment (client)
   - Railway/Render deployment (server)
   - Environment variables setup
   - Custom domain configuration

PRODUCTION OPTIMIZATIONS:
- Minify CSS and JS
- Optimize images
- Add service worker (optional)
- Configure caching headers
- Add API rate limiting
- Error logging

DOCUMENTATION:
- Add JSDoc comments to all functions
- Create API documentation
- Add component usage examples
- Include screenshots in README

Please create comprehensive documentation and deployment guides.
```

### What to Expect from Phase 7
- Production-ready application
- Complete documentation
- Deployment guides
- Maintenance instructions

---

## 🎯 Phase 8: Testing & Quality Assurance

### Cursor Prompt for Phase 8

```
Let's implement testing and quality assurance for Phase 8.

TESTING REQUIREMENTS:
1. Unit tests for utility functions
2. Component tests for React components
3. Integration tests for API endpoints
4. E2E tests for critical user flows

FILES TO CREATE:
1. client/tests/
   - SearchForm.test.jsx
   - BlockRenderer.test.jsx
   - References.test.jsx
   - App.test.jsx

2. server/tests/
   - api.test.js
   - serpapi.test.js

TESTING SETUP:
- Vitest for unit/component tests
- React Testing Library
- MSW for API mocking
- Supertest for API testing

QUALITY CHECKS:
- ESLint configuration
- Prettier for code formatting
- Husky pre-commit hooks
- Lighthouse performance audit

CODE QUALITY:
- Add PropTypes or TypeScript
- Error boundary components
- Input validation
- Security headers
- CORS configuration

Please set up testing infrastructure and create initial test suites.
```

### What to Expect from Phase 8
- Comprehensive test coverage
- Quality assurance tools
- CI/CD ready
- Maintainable codebase

---

## 🔧 Troubleshooting Guide

### Common Issues

**Server not starting:**
- Check SERPAPI_KEY is set in .env
- Verify port 5174 is available
- Check Node.js version (16+)

**Client can't connect to server:**
- Verify proxy configuration in vite.config.js
- Check both server and client are running
- Confirm server URL is correct

**Styling not applying:**
- Clear Tailwind cache
- Rebuild with `npm run build`
- Check Tailwind config is loading properly

**SerpAPI errors:**
- Verify API key is valid
- Check SerpAPI quota
- Ensure query is properly encoded

---

## 📚 Additional Resources

### SerpAPI Documentation
- [SerpAPI Google Search](https://serpapi.com/google-search-api)
- [AI Overview Engine](https://serpapi.com/ai-overview)

### React + Vite
- [Vite Guide](https://vitejs.dev/guide/)
- [React Documentation](https://react.dev/)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Custom Configuration](https://tailwindcss.com/docs/configuration)

### NerdOptimize
- Brand Guidelines (provided)
- Logo Assets

---

## 🎉 Success Checklist

After completing all phases, verify:

- [ ] Server running and SerpAPI integration working
- [ ] Client displays with NerdOptimize branding
- [ ] Search functionality working end-to-end
- [ ] AI Overview blocks rendering correctly
- [ ] Citations and references displaying properly
- [ ] Responsive design on all devices
- [ ] All advanced features implemented
- [ ] Documentation complete
- [ ] Tests passing
- [ ] Ready for deployment

---

## 📝 Notes

- Keep NerdOptimize brand guidelines in mind at every step
- Use consistent naming conventions (camelCase for variables, PascalCase for components)
- Comment complex logic
- Commit after each phase completion
- Test thoroughly before moving to next phase
- Ask questions if requirements are unclear

---

## 🚀 Quick Start Summary

```bash
# 1. Get SerpAPI Key
# Sign up at https://serpapi.com

# 2. Clone and setup
git clone <your-repo>
cd nerdoptimize-ai-overview

# 3. Server setup
cd server
npm install
echo "SERPAPI_KEY=your_key_here" > .env
npm run dev

# 4. Client setup (new terminal)
cd client
npm install
npm run dev

# 5. Open browser
# http://localhost:5173
```

---

**Built with ❤️ using NerdOptimize Brand Guidelines**

*Last Updated: December 2024*
