# Getting Started - PDF Signing App

## Quick Start (2 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Both Services
```bash
npm run dev-full
```

This starts:
- **Frontend**: http://localhost:5173
- **Mock Server**: http://localhost:3001

### 3. Open Your Browser
Navigate to [http://localhost:5173](http://localhost:5173) and start uploading PDFs!

---

## Detailed Setup

### Prerequisites
- **Node.js**: Version 16 or higher
  - Download from [nodejs.org](https://nodejs.org)
  - Check version: `node --version`
- **npm**: Comes with Node.js (v7+ recommended)
  - Check version: `npm --version`

### Installation Steps

```bash
# 1. Navigate to project directory
cd /Users/danilanpilov/code/test-task

# 2. Install all dependencies
npm install

# 3. Verify installation
npm run build  # This will compile TypeScript and bundle the app
```

---

## Running the Application

### Option A: Run Everything Together (Recommended)

```bash
npm run dev-full
```

This runs the development server and mock server concurrently.

**Output will show:**
```
> concurrently "npm run dev" "npm run mock-server"
[0] (Vite dev server details...)
[1] 📄 PDF Signing Mock Server running on http://localhost:3001
```

### Option B: Run Services Separately

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Mock Server:**
```bash
npm run mock-server
```

---

## Using the Application

### Upload a PDF

1. **Click "Choose File"** or **drag a PDF** into the upload area
2. The app validates:
   - File must be a PDF
   - File size must be < 10 MB
3. Once valid, the PDF is sent to the mock server
4. The mock server "signs" the PDF (adds a signature marker)
5. The signed PDF appears in the viewer

### Interact with the PDF

- **Navigate Pages**: Use "Previous" and "Next" buttons or type a page number
- **Zoom In**: Click "+" button (max 300%)
- **Zoom Out**: Click "−" button (min 50%)
- **Reset Zoom**: Click "Reset" button
- **Upload Another**: Click "Upload Another PDF" to start fresh

---

## Testing on Mobile Devices

### Test on Actual Mobile Device

1. **Find your computer's IP address:**
   ```bash
   # On macOS
   ifconfig | grep inet
   
   # On Windows
   ipconfig
   ```

2. **Update Vite config** (optional for easy testing):
   - Edit `vite.config.ts` to expose network:
   ```typescript
   server: {
     port: 5173,
     host: '0.0.0.0',  // Expose to network
     // ... rest of config
   }
   ```

3. **Access from mobile:**
   - Open browser on mobile device
   - Navigate to: `http://<your-ip>:5173`
   - For example: `http://192.168.1.100:5173`

### Test with Chrome DevTools

1. Open the app at `http://localhost:5173`
2. Press `F12` or `Cmd+Option+I` to open DevTools
3. Click the device toggle (phone icon) in DevTools
4. Select your device type (iPhone, Android, etc.)
5. Resize browser window to test responsiveness

---

## Environment Variables

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

**Optional configurations:**

```env
# API endpoint (for production or different server)
VITE_API_URL=http://localhost:3001

# Request timeout in milliseconds
VITE_API_TIMEOUT=30000

# Max PDF file size in bytes
VITE_PDF_MAX_SIZE=10485760
```

---

## Project Structure

```
test-task/
├── src/                          # Source code
│   ├── components/
│   │   ├── PDFUploader.tsx       # Upload component
│   │   └── PDFViewer.tsx         # Viewer component
│   ├── styles/
│   │   ├── PDFUploader.module.css
│   │   └── PDFViewer.module.css
│   ├── App.tsx                   # Main app component
│   ├── App.css                   # App styles
│   ├── main.tsx                  # Entry point
│   ├── index.css                 # Global styles
│   └── vite-env.d.ts            # Type definitions
├── mock-server.js                # Node.js mock signing server
├── vite.config.ts                # Vite configuration
├── tsconfig.json                 # TypeScript configuration
├── index.html                    # HTML template
├── package.json                  # Dependencies
└── README.md                      # Project documentation
```

---

## Common Tasks

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` directory. Ready to deploy!

### Preview Production Build Locally

```bash
npm run preview
```

Then visit `http://localhost:4173`

### Check Mock Server Health

```bash
curl http://localhost:3001/health
```

Response:
```json
{
  "status": "ok",
  "service": "PDF Signing Service"
}
```

### Test PDF Upload Manually

```bash
# Using curl (requires a sample.pdf in current directory)
curl -F "pdf=@sample.pdf" http://localhost:3001/sign
```

---

## Troubleshooting

### "Port 5173 already in use"

```bash
# Kill process on port 5173 (macOS/Linux)
lsof -ti:5173 | xargs kill -9

# Or use a different port
PORT=5174 npm run dev
```

### "Port 3001 already in use"

```bash
# Kill process on port 3001 (macOS/Linux)
lsof -ti:3001 | xargs kill -9

# Or change in mock-server.js (line ~80)
```

### "Cannot find module 'pdfjs-dist'"

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### PDF doesn't display after upload

1. Check browser console for errors (F12)
2. Verify mock server is running: `curl http://localhost:3001/health`
3. Check network tab (DevTools) for failed requests
4. Try a different PDF file

### CSS not loading

```bash
npm run build  # Rebuilds CSS
npm run dev    # Restarts dev server
```

---

## Development Tips

### Hot Module Replacement (HMR)

Changes to `.tsx` and `.css` files automatically reload. Just save your file!

### TypeScript Checking

```bash
# Type check without building
npx tsc --noEmit
```

### Debug Mode

1. Open DevTools (F12)
2. Set breakpoints in source code
3. Reload page (F5)
4. Code execution will pause at breakpoints

---

## Performance

### Bundle Size
- Main JS: ~520 KB (gzipped: ~158 KB)
- PDF.js adds ~300 KB (required for viewing)
- CSS: ~8.9 KB (gzipped: ~2.2 KB)

### Optimization Tips
- Use the production build for better performance
- PDF.js caches rendered pages
- Base64 decoding is optimized for mobile

---

## Next Steps

### Customization Ideas
1. **Add real PDF signing** with libraries like `pdf-lib`
2. **Implement authentication** (OAuth, JWT)
3. **Add email delivery** integration
4. **Create batch uploading** for multiple PDFs
5. **Add document history** and tracking
6. **Implement biometric auth** on mobile

### Deployment
1. **Build**: `npm run build`
2. **Upload `dist/` folder to web host:**
   - Vercel, Netlify, GitHub Pages, AWS S3, etc.
3. **Update API endpoint** in `.env` for production

---

## Support & Documentation

- **React**: [react.dev](https://react.dev)
- **TypeScript**: [typescriptlang.org](https://www.typescriptlang.org/)
- **Vite**: [vitejs.dev](https://vitejs.dev)
- **PDF.js**: [mozilla.github.io/pdf.js](https://mozilla.github.io/pdf.js/)

---

## Next: Start Building! 🚀

```bash
npm run dev-full
```

Visit http://localhost:5173 and begin testing!
