# 🚀 NerdOptimize AI Overview Tracker - Setup Guide

## Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager
- SerpAPI key (already configured in server/.env)

### Step 1: Install Server Dependencies

```bash
cd server
npm install
```

### Step 2: Configure Environment Variables

The API key has been configured. If you need to update it, edit `server/.env`:

```bash
SERPAPI_KEY=f5bc5eb1630785eb13422e847bd4b3e397f22805ea00fa1cf4cd343a4acbb67c
PORT=5174
NODE_ENV=development
```

### Step 3: Start the Server

```bash
cd server
npm run dev
```

The server will start on `http://localhost:5174`

### Step 4: Install Client Dependencies

Open a new terminal:

```bash
cd client
npm install
```

### Step 5: Start the Client

```bash
cd client
npm run dev
```

The client will start on `http://localhost:5173`

### Step 6: Open in Browser

Navigate to `http://localhost:5173` and start searching!

## Project Structure

```
AI_Overview/
├── server/
│   ├── index.js          # Express server with SerpAPI integration
│   ├── package.json      # Server dependencies
│   └── .env             # Environment variables (API key)
├── client/
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── Header.jsx
│   │   │   ├── SearchForm.jsx
│   │   │   ├── BlockRenderer.jsx
│   │   │   ├── Citations.jsx
│   │   │   └── References.jsx
│   │   ├── App.jsx      # Main app component
│   │   ├── App.css      # Global styles
│   │   ├── main.jsx     # React entry point
│   │   └── index.css    # Tailwind imports
│   ├── index.html       # HTML template
│   ├── package.json     # Client dependencies
│   ├── vite.config.js   # Vite configuration
│   ├── tailwind.config.js # Tailwind configuration
│   └── postcss.config.js  # PostCSS configuration
└── .gitignore
```

## Features

✅ **Two-step SerpAPI integration** - Fetches full AI Overview data
✅ **NerdOptimize branding** - Complete with colors, typography, and logo
✅ **Component-based architecture** - Modular React components
✅ **Responsive design** - Works on all devices
✅ **Citation linking** - Click citations to scroll to references
✅ **Error handling** - User-friendly error messages
✅ **Loading states** - Visual feedback during searches

## API Endpoints

### Server Endpoints

- `GET /health` - Health check
- `GET /api/search?q={query}` - Search for AI Overview

## Troubleshooting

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

## Development Commands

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

## Next Steps

1. Test the application with various search queries
2. Customize branding if needed (colors in `tailwind.config.js`)
3. Add features from Phase 6 (search history, export, etc.)
4. Deploy to production (see deployment guide)

## Support

For detailed documentation, see:
- `MASTER-INDEX.md` - Complete documentation index
- `nerdoptimize-ai-overview-tracker-guide.md` - Phase-by-phase guide
- `quick-reference-card.md` - Quick reference for development

---

**Built with ❤️ using NerdOptimize Brand Guidelines**

