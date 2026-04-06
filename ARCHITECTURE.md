# Architecture & Quick Reference

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    User's Browser (Port 5173)               │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    App.tsx                           │  │
│  │  Orchestrates: Upload ↔ Viewer                       │  │
│  │  State: signedPdfUrl, reset handler                  │  │
│  └──────────────────────────────────────────────────────┘  │
│           │                              │                  │
│           ├─────────────────┬────────────┤                  │
│           ▼                 ▼            ▼                  │
│      [PDFUploader]    [PDFViewer]   [Navigation]           │
│      - Drag & drop   - Rendering   - Upload Another        │
│      - Validation    - Page nav.                            │
│      - Error msgs    - Zoom ctrl.                           │
│           │                ▲                                │
│           │                │                                │
│           └────────────────┘                                │
│                  ▲  ▼                                       │
│           HTTP API Calls                                    │
│      (Fetch/FormData/Blob)                                  │
└─────────────────────────────────────────────────────────────┘
         │
         │ HTTPS/HTTP
         │ Proxy: /api → localhost:3001
         │
┌─────────────────────────────────────────────────────────────┐
│        Mock Server (Port 3001) - Node.js                    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              HTTP Server (Core Module)               │  │
│  │  - Listen on :3001                                   │  │
│  │  - CORS enabled                                      │  │
│  │  - Multipart form parser                             │  │
│  └──────────────────────────────────────────────────────┘  │
│           ▲                           ▲                     │
│           │                           │                     │
│       GET /health              POST /sign                   │
│       (Health check)      (Sign & return PDF)               │
│           │                           │                     │
│           └───────────────┬───────────┘                     │
│                           │                                 │
│                  [PDF Processing]                           │
│                  1. Parse multipart                         │
│                  2. Extract PDF buffer                      │
│                  3. Add signature metadata                  │
│                  4. Encode to base64                        │
│                  5. Return JSON response                    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
App
├── PDFUploader
│   ├── Form Input Handler
│   ├── Drag-Drop Handler
│   ├── File Validator
│   ├── Error States
│   ├── Loading States
│   └── Fetch to /api/sign
│
└── PDFViewer
    ├── PDF.js Initialization
    ├── Document Loader
    ├── Page Renderer
    │   └── Canvas → Image Conversion
    ├── Controls Container
    │   ├── Navigation Controls
    │   │   ├── Previous Button
    │   │   ├── Page Input
    │   │   └── Next Button
    │   └── Zoom Controls
    │       ├── Zoom In
    │       ├── Zoom Out
    │       └── Reset
    ├── Error Boundary
    └── Loading Spinner
```

---

## Data Flow Diagram

### Upload Flow
```
User Action (File Drop/Select)
    ↓
PDFUploader validates file
    ↓ (valid)
Create FormData with PDF
    ↓
POST /api/sign → Vite Proxy → localhost:3001/sign
    ↓
Mock Server receives request
    ↓
Multipart Parser extracts PDF
    ↓
Sign PDF (add metadata)
    ↓
Encode to Base64
    ↓
Return JSON: { success: true, signedPdf: "..." }
    ↓
Frontend receives response
    ↓
Decode Base64 → Uint8Array
    ↓
Create Blob from array
    ↓
Create ObjectURL (blob:...)
    ↓
Pass to PDFViewer
    ↓
App state updated: signedPdfUrl = blob URL
    ↓
PDFViewer component renders
```

### Viewing Flow
```
PDF Blob URL available
    ↓
PDFViewer mounts
    ↓
Initialize pdf.js worker
    ↓
Load PDF document from URL
    ↓
Get page count: numPages
    ↓
Load specific page (currentPage)
    ↓
Create viewport with current scale
    ↓
Create canvas with viewport dimensions
    ↓
Render page to canvas
    ↓
Convert canvas to image data URL
    ↓
Display image in viewer
    ↓
User interaction (zoom, navigate)
    ↓
Re-render current page with new scale
    ↓
Update display
```

---

## State Management

### App-Level State
```typescript
App {
  signedPdfUrl: string | null      // Blob URL of signed PDF
  handlePdfSigned(url)              // Callback from PDFUploader
  handleReset()                     // Return to upload screen
}
```

### PDFUploader State
```typescript
PDFUploader {
  isDragging: boolean               // Drag-drop zone highlight
  isUploading: boolean              // Show loading spinner
  error: string | null              // Error message
  fileName: string | null           // Selected file name
  
  validateFile(file)                // Type & size checks
  uploadPdf(file)                   // Send to server
  handleDrop()                      // Drag-drop handler
  handleFileInput()                 // Click file input
}
```

### PDFViewer State
```typescript
PDFViewer {
  currentPage: number               // Current viewing page
  numPages: number                  // Total page count
  scale: number                     // Zoom level (0.5-3.0)
  isLoading: boolean                // Show spinner
  error: string | null              // Error message
  
  handleNextPage()                  // Navigate forward
  handlePrevPage()                  // Navigate backward
  handleZoomIn()                    // Increase zoom
  handleZoomOut()                   // Decrease zoom
  handleResetZoom()                 // Return to default
}

PDFPage {
  pageCanvas: string | null         // Rendered image
  isRendering: boolean              // Render in progress
  error: string | null              // Render error
}
```

---

## File Size Reference

```
Production Bundle
├── HTML
│   └── index.html                  0.47 KB
├── CSS
│   └── index-*.css                 8.90 KB
├── JavaScript (including React, TypeScript, PDF.js)
│   └── index-*.js                520.48 KB
│       ├── React & DOM             ~50 KB
│       ├── PDF.js library         ~300 KB
│       ├── App code               ~20 KB
│       └── Vite runtime           ~150 KB
└── Total Gzipped                    ~200 KB

Uncompressed: ~530 KB
Gzipped (typical): ~200 KB
```

---

## Key Files & Responsibilities

| File | Purpose | Imports | Exports |
|------|---------|---------|---------|
| `App.tsx` | Main orchestrator | React, PDFUploader, PDFViewer, styles | App component |
| `PDFUploader.tsx` | File upload UI | React, styles | PDFUploader component |
| `PDFViewer.tsx` | PDF display | React, pdf.js, styles | PDFViewer, PDFPage components |
| `mock-server.js` | Mock signing API | Node.js built-ins | HTTP server |
| `vite.config.ts` | Build config | Vite, React plugin | Configuration |
| `main.tsx` | React entry | React-DOM, App | Root render |
| `*.module.css` | Scoped styles | (imported in components) | CSS classes |

---

## API Contract

### Request: POST /sign

```
Content-Type: multipart/form-data

Body:
┌─────────────────────────────────────┐
│ pdf: <binary PDF file>              │
│      (form field name: "pdf")       │
└─────────────────────────────────────┘

Example with curl:
curl -F "pdf=@document.pdf" \
     http://localhost:3001/sign
```

### Response: 200 OK

```json
{
  "success": true,
  "message": "PDF signed successfully",
  "signedPdf": "JVBERi0xLjQKJeLjz9MNCjEgMCBvYmo8PC9UeXBlL0..."
}
```

### Response: Error (400/500)

```json
{
  "error": "No PDF file found in request"
}

or

{
  "error": "Failed to sign PDF"
}
```

---

## Styling Architecture

### CSS Modules Structure
```
Scoped to components - no class name conflicts

PDFUploader.module.css
├── .uploader
├── .uploadCard
├── .dropZone
├── .dropZone.dragging (modifier)
├── .spinner (animation)
├── .errorMessage
├── .selectedFile
└── @media queries for responsive

PDFViewer.module.css
├── .viewer
├── .header
├── .controls
├── .canvasContainer
├── .pdfPage
├── .spinner
└── @media queries for responsive
```

### Global Styles
```
index.css - Reset & shared
├── * Reset (margin, padding, box-sizing)
├── Body font/background
├── Button base styles
├── Input base styles
└── Mobile viewport settings

App.css - App layout
├── .app-container (flex column)
├── .app-header (gradient bg)
├── .app-main (content area)
├── .app-footer
└── Responsive adjustments
```

---

## Build Process

```
Source Code (TypeScript + CSS)
    ↓
TypeScript Compiler (tsc)
    ├─ Type checking
    └─ No code generation (preserveSourceMaps)
    ↓
Vite Bundler
    ├─ ES Module resolution
    ├─ React JSX transform
    ├─ CSS minification
    ├─ JavaScript minification
    ├─ Code splitting (pdf.js)
    └─ Source maps (production)
    ↓
dist/ Directory
    ├─ index.html (with script/link tags)
    ├─ assets/index-*.css (minified)
    └─ assets/index-*.js (minified, gzipped)
```

---

## Deployment Architecture

```
┌─────────────────────────┐
│   Your CDN/Web Server   │
│  (Vercel, Netlify, AWS) │
└────────────┬────────────┘
             │
    ┌────────┴─────────┐
    ▼                   ▼
   HTML            Assets (JS/CSS)
   ↓                     ↓
Static files       Cached & Gzipped
Served directly    Long-term cache headers
```

---

## TypeScript Configuration

```typescript
Compilation Target: ES2020
Module System: ESNext
JSX: react-jsx (automatic)
Strict Mode: ON
├─ noImplicitAny: true
├─ noUnusedLocals: true
├─ noUnusedParameters: true
└─ noFallthroughCasesInSwitch: true

Module Resolution: bundler
Isolates Modules: true
Allows Synthetic Defaults: true
Skip Lib Check: true
```

---

## Environment Variables Map

```
Frontend (Vite):
├─ VITE_API_URL         → API endpoint (http://localhost:3001)
├─ VITE_API_TIMEOUT     → Request timeout ms
└─ VITE_PDF_MAX_SIZE    → Max upload bytes

Backend (Mock Server):
└─ PORT                 → Server port (fallback: 3001)
```

---

## Quick Navigation

### Find by Task
- **Change upload UI** → `src/components/PDFUploader.tsx`
- **Change viewer UI** → `src/components/PDFViewer.tsx`
- **Change colors/fonts** → `src/styles/`, `src/App.css`, `src/index.css`
- **Add API validation** → `mock-server.js` (request handling)
- **Change PDF.js settings** → `src/components/PDFViewer.tsx` (renderPage options)
- **Add logging** → Both component files (add console.log)
- **Change server port** → `mock-server.js` line 92, `vite.config.ts` proxy
- **Modify build output** → `vite.config.ts`

### Find by Pattern
- **Feature: Upload** → PDFUploader.tsx
- **Feature: Signing** → mock-server.js
- **Feature: Display** → PDFViewer.tsx
- **Feature: Navigation** → App.tsx state + PDFUploader/Viewer
- **Styling: Responsive** → All *.module.css (media queries)
- **Styling: Colors** → index.css, App.css, module files
- **Error Handling** → All .tsx files (try/catch blocks)
- **Types/Interfaces** → Component interfaces at file top

---

## Development Workflow

### 1. Start Everything
```bash
npm run dev-full
```

### 2. Edit Files
- Save any `.tsx` or `.css` file
- Vite HMR automatically reloads
- Changes visible in ~200ms

### 3. Test Changes
- Reload browser (F5 if needed)
- Check DevTools (F12) for errors
- Test on mobile via DevTools device emulation

### 4. When Done
```bash
npm run build     # Test production build
npm run preview   # Preview production build
```

### 5. Deploy
```bash
# Copy dist/ folder to host
# Update API_URL for production
# Done!
```

---

## FAQ - Quick Answers

**Q: How do I customize colors?**
A: Edit `src/index.css` (line 19: body background gradient) and variable colors in module CSS files

**Q: How do I change the server port?**
A: Edit `mock-server.js` line 92 and `vite.config.ts` proxy target

**Q: How do I test on my phone?**
A: Run `npm run dev`, find your IP with `ifconfig | grep inet`, visit `http://<ip>:5173`

**Q: How do I deploy?**
A: Run `npm run build`, upload `dist/` folder to hosting (Vercel, Netlify, etc.)

**Q: Can I use real PDF signing?**
A: Yes! Replace signing logic in `mock-server.js` with `pdf-lib` or similar

**Q: How do I add features?**
A: Create new components in `src/components/`, import in App.tsx, style with module CSS

---

## Performance Checklist

- [x] Vite for fast bundling
- [x] CSS Modules to prevent bloat
- [x] PDF.js lazy-loads pages
- [x] Images converted for display (not PDF.js canvas)
- [x] Gzip compression configured
- [x] No external CDN dependencies
- [x] Responsive design (mobile-first)
- [x] TypeScript for safety

---

## Security Checklist

- [x] File type validation (PDF only)
- [x] File size limits (10 MB)
- [x] No arbitrary code execution
- [x] Base64 safe encoding
- [x] CORS configured
- [x] No sensitive data in URLs
- [x] Error messages reveal nothing
- [x] Ready for HTTPS deployment

---

Ready to develop? Start with:
```bash
npm run dev-full
```

Questions? Check [README.md](README.md) and [GETTING_STARTED.md](GETTING_STARTED.md)
