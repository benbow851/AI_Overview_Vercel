# 🎯 NerdOptimize AI Overview Tracker

A full-stack application that fetches and displays Google AI Overviews using SerpAPI, styled with NerdOptimize brand guidelines.

## ✨ Features

- 🔍 **Search AI Overviews** - Query Google's AI-powered search results
- 📝 **Rich Content Display** - Renders paragraphs, headings, lists, tables, and code blocks
- 🔗 **Citation Linking** - Interactive citations with click-to-highlight
- 📚 **Reference Cards** - Beautiful cards with copy-to-clipboard functionality
- 🎯 **Complete Citation Mapping** - Maps all reference_indexes to references array
- 🌐 **Reference Enrichment** - Extracts full snippets from source webpages
- 🔄 **Nested List Support** - Handles complex nested text_blocks structures
- 🎨 **NerdOptimize Branding** - Complete with brand colors, typography, and logo
- 📱 **Responsive Design** - Works perfectly on all devices
- ⚡ **Fast & Modern** - Built with React 18, Vite, and Tailwind CSS
- 🇹🇭 **Thai Language Support** - Optimized for Thai search queries

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation & Setup

1. **Install server dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Install client dependencies:**
   ```bash
   cd client
   npm install
   ```

3. **Start the server** (Terminal 1):
   ```bash
   cd server
   npm run dev
   ```
   Server runs on `http://localhost:5174`

4. **Start the client** (Terminal 2):
   ```bash
   cd client
   npm run dev
   ```
   Client runs on `http://localhost:5173`

5. **Open your browser:**
   Navigate to `http://localhost:5173` and start searching!

## 📁 Project Structure

```
AI_Overview/
├── server/                 # Express backend
│   ├── index.js           # Server with SerpAPI integration
│   ├── package.json        # Server dependencies
│   └── .env               # Environment variables (API key)
│
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Header.jsx
│   │   │   ├── SearchForm.jsx
│   │   │   ├── BlockRenderer.jsx
│   │   │   ├── Citations.jsx
│   │   │   └── References.jsx
│   │   ├── App.jsx         # Main app component
│   │   ├── App.css         # Global styles
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # Tailwind imports
│   ├── index.html          # HTML template
│   ├── package.json        # Client dependencies
│   ├── vite.config.js      # Vite configuration
│   ├── tailwind.config.js  # Tailwind with NerdOptimize colors
│   └── postcss.config.js   # PostCSS configuration
│
├── SETUP.md                # Detailed setup instructions
├── MASTER-INDEX.md         # Complete documentation index
├── nerdoptimize-ai-overview-tracker-guide.md  # Phase-by-phase guide
├── quick-reference-card.md  # Quick reference for development
└── .gitignore             # Git ignore rules
```

## 🎨 NerdOptimize Branding

### Colors
- **Navy Black** (#1d252d) - 50% usage - Main backgrounds
- **Calming Blue** (#4d62a7) - 28% usage - CTAs and accents
- **Smoky Cloud** (#dfe6ef) - 15% usage - Secondary backgrounds
- **Eggshells** (#d9d4c8) - 7% usage - Subtle accents

### Typography
- **Primary Font:** Poppins (Google Fonts)
- **Weights:** 300, 400, 500, 600, 700

### Design Principles
- Bold and minimal
- Rounded corners (8px, 12px)
- Smooth transitions (300ms)
- Generous spacing
- Professional yet approachable

## 🔧 API Configuration

The server uses SerpAPI to fetch Google AI Overviews. The API key is already configured in `server/.env`.

### Two-Step Fetch Process

1. **Initial Request:** Fetches AI Overview with `json_restrictor=ai_overview`
2. **Full Data Request:** If `page_token` exists, fetches complete AI Overview data

### Endpoints

- `GET /health` - Health check
- `GET /api/search?q={query}` - Search for AI Overview

## 📦 Available Scripts

### Server
```bash
cd server
npm run dev    # Start with auto-reload
npm start      # Start production server
```

### Client
```bash
cd client
npm run dev    # Start dev server
npm run build  # Build for production
npm run preview # Preview production build
```

## 🐛 Troubleshooting

### Server won't start
- Check if port 5174 is available
- Verify `.env` file exists in `server/` directory
- Check Node.js version: `node --version` (should be 16+)

### Client can't connect to server
- Ensure server is running on port 5174
- Check proxy configuration in `client/vite.config.js`
- Verify both servers are running

### Styles not applying
- Clear Vite cache: `rm -rf client/node_modules/.vite`
- Reinstall dependencies: `cd client && npm install`
- Restart dev server

### SerpAPI errors
- Verify API key is valid
- Check SerpAPI credit balance
- Test API directly: `curl "http://localhost:5174/api/search?q=test"`

## 🧩 Components

### Header
Displays NerdOptimize logo and tagline.

### SearchForm
Search input with submit button and loading state.

### BlockRenderer
Renders different types of content blocks:
- Paragraphs with citations
- Headings
- Lists (bulleted/numbered)
- Tables
- Code blocks

### Citations
Inline citation numbers that link to references.

### References
Card-based display of all referenced sources with links.

## 🚢 Deployment

### Client (Frontend)
- **Vercel** (recommended) - Easy React deployment
- **Netlify** - Alternative with similar features
- **GitHub Pages** - Free static hosting

### Server (Backend)
- **Railway** (recommended) - Easy Node.js deployment
- **Render** - Free tier available
- **Heroku** - Popular platform

See `SETUP.md` for detailed deployment instructions.

## 📚 Documentation

- **SETUP.md** - Detailed setup and installation guide
- **MASTER-INDEX.md** - Complete documentation index
- **nerdoptimize-ai-overview-tracker-guide.md** - Phase-by-phase development guide
- **quick-reference-card.md** - Quick reference for colors, patterns, and commands

## 🎯 Testing Queries

Try these queries to test AI Overview responses:

- "what is seo"
- "how to optimize website"
- "best practices content marketing"
- "what makes a good crm"
- "google search algorithms"
- "link building strategies"

## 🔐 Environment Variables

### Server (.env)
```bash
SERPAPI_KEY=your_serpapi_key_here
PORT=5174
NODE_ENV=development
USE_DIRECT_SCRAPING=false
```

Get your SerpAPI key from: https://serpapi.com/ (Free tier: 100 searches/month)

## 📝 License

ISC

## 👥 Author

NerdOptimize

---

**Built with ❤️ using NerdOptimize Brand Guidelines**

For questions or issues, refer to the documentation files or check the troubleshooting section.
