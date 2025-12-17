# 🔧 Troubleshooting Guide

## Issue: Blank Page on http://localhost:5173

### Step 1: Verify Servers Are Running

**Check if Vite dev server is running:**
```bash
ps aux | grep vite
```

**If not running, start it:**
```bash
cd client
npm run dev
```

**Check if Express server is running:**
```bash
ps aux | grep "node.*index.js"
```

**If not running, start it:**
```bash
cd server
npm run dev
```

### Step 2: Browser Console Check

1. Open browser console:
   - **Mac:** Cmd + Option + I
   - **Windows/Linux:** F12 or Ctrl + Shift + I

2. Look for errors:
   - Red error messages
   - Failed network requests
   - JavaScript errors

3. Check for "App component mounted" message (should appear if React is working)

### Step 3: Hard Refresh Browser

- **Mac:** Cmd + Shift + R
- **Windows/Linux:** Ctrl + Shift + R

This clears the browser cache and reloads all assets.

### Step 4: Verify Dependencies

**Check if client dependencies are installed:**
```bash
cd client
ls node_modules
```

**If missing, install:**
```bash
cd client
npm install
```

**Check if server dependencies are installed:**
```bash
cd server
ls node_modules
```

**If missing, install:**
```bash
cd server
npm install
```

### Step 5: Check Port Availability

**Check if port 5173 is in use:**
```bash
lsof -i :5173
```

**Check if port 5174 is in use:**
```bash
lsof -i :5174
```

If ports are in use by other processes, kill them or change ports in config files.

### Step 6: Verify File Structure

Ensure these files exist:
- `client/index.html`
- `client/src/main.jsx`
- `client/src/App.jsx`
- `client/src/index.css`
- `client/tailwind.config.js`
- `client/postcss.config.js`
- `client/vite.config.js`

### Step 7: Check Vite Output

Look at the terminal where you ran `npm run dev` in the client directory. You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 8: Test Direct Access

Try accessing these URLs directly:
- `http://localhost:5173/src/main.jsx` - Should show JavaScript code
- `http://localhost:5173/src/App.jsx` - Should show JavaScript code
- `http://localhost:5174/health` - Should show JSON health check

### Step 9: Clear Vite Cache

```bash
cd client
rm -rf node_modules/.vite
npm run dev
```

### Step 10: Reinstall Dependencies

If nothing else works:
```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Common Errors and Solutions

### Error: "Cannot find module"
**Solution:** Run `npm install` in the affected directory

### Error: "Port already in use"
**Solution:** Kill the process using the port or change the port in config

### Error: "Failed to fetch" in browser
**Solution:** Make sure the Express server is running on port 5174

### Blank page with no errors
**Solution:** 
1. Hard refresh (Cmd+Shift+R)
2. Check if React is mounting (look for "App component mounted" in console)
3. Verify CSS is loading (check Network tab in DevTools)

### Styles not applying
**Solution:**
1. Clear Vite cache: `rm -rf client/node_modules/.vite`
2. Restart dev server
3. Hard refresh browser

## Still Not Working?

1. Check the terminal output for any error messages
2. Share the browser console errors
3. Verify Node.js version: `node --version` (should be 16+)
4. Try a different browser
5. Check firewall/antivirus settings

---

**Need more help?** Check the main README.md or SETUP.md files.

