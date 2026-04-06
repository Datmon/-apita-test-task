# Testing & Verification Guide

## Pre-Launch Checklist

Before deploying or using in production, verify all components work correctly.

---

## 1. Installation Verification ✅

```bash
# Check Node.js version (should be 16+)
node --version  # v16.0.0 or higher

# Check npm version (should be 7+)
npm --version   # v7.0.0 or higher

# Install dependencies
npm install

# Verify no critical vulnerabilities
npm audit
```

---

## 2. Build Verification ✅

```bash
# TypeScript compilation should succeed
npm run build

# Expected output:
# ✓ 38 modules transformed.
# dist/index.html                   0.47 kB
# dist/assets/index-*.css           8.90 kB
# dist/assets/index-*.js          520.48 kB
# ✓ built in ~700ms
```

---

## 3. Development Server Start ✅

### Test 1: Frontend Server
```bash
# Terminal 1
npm run dev

# Expected output:
#   VITE v4.5.x  ready in 123 ms
#   ➜  Local:   http://localhost:5173/
#   ➜  press h + enter to show help
```

### Test 2: Mock Server
```bash
# Terminal 2
npm run mock-server

# Expected output:
# 📄 PDF Signing Mock Server running on http://localhost:3001
#    Endpoint: POST http://localhost:3001/sign
#    Health check: GET http://localhost:3001/health
```

### Test 3: Both Together
```bash
npm run dev-full

# Should see both outputs above in terminal
```

---

## 4. API Endpoint Testing ✅

### Health Check
```bash
# Test mock server is running
curl http://localhost:3001/health

# Expected response:
# {"status":"ok","service":"PDF Signing Service"}
```

### Test with Sample PDF
```bash
# Create a minimal valid PDF for testing
# (You'll need a real PDF file)

# Test the signing endpoint
curl -F "pdf=@sample.pdf" http://localhost:3001/sign

# Expected response:
# {"success":true,"message":"PDF signed successfully","signedPdf":"...base64..."}
```

---

## 5. Browser Testing ✅

### Desktop Browser Tests

1. **Page Load**
   - [ ] Open http://localhost:5173
   - [ ] Page loads without errors
   - [ ] Header displays "Scanovate PDF Signing"
   - [ ] Upload card is visible
   - [ ] Console has no errors (F12 → Console)

2. **Upload Interface**
   - [ ] Upload card displays
   - [ ] Drop zone is visible with icon
   - [ ] "Choose File" button is clickable
   - [ ] Description text is readable
   - [ ] File info section shows limits

3. **File Selection**
   - [ ] Click "Choose File" opens file browser
   - [ ] Can select a PDF file
   - [ ] Selected file shows file name
   - [ ] Invalid file shows error message
   - [ ] File too large shows error message

4. **Drag and Drop**
   - [ ] Drag PDF into drop zone
   - [ ] Drop zone highlights on drag
   - [ ] File is accepted
   - [ ] Shows file name
   - [ ] Works with multiple attempts

5. **Upload Process**
   - [ ] Click upload or drop file
   - [ ] Shows "Signing your PDF..." spinner
   - [ ] Mock server receives request
   - [ ] After ~100ms, shows signed PDF
   - [ ] Navigation to viewer is smooth

6. **PDF Viewer**
   - [ ] PDF displays in viewer
   - [ ] Success message shows: "PDF Signed Successfully!"
   - [ ] Page info shows correct page count
   - [ ] Controls (Previous, Next, Zoom) are visible

7. **Page Navigation**
   - [ ] Previous button works
   - [ ] Next button works
   - [ ] Page input accepts numbers
   - [ ] Can jump to specific page
   - [ ] Buttons disable at boundaries

8. **Zoom Controls**
   - [ ] Zoom in (+) increases zoom level
   - [ ] Zoom out (−) decreases zoom level
   - [ ] Zoom level displays correctly
   - [ ] Reset button returns to default
   - [ ] Zoom stays within 50-300% range

9. **Upload Another**
   - [ ] Click "Upload Another PDF" button
   - [ ] Returns to upload interface
   - [ ] Upload history doesn't interfere
   - [ ] Can upload new PDF

10. **Error Scenarios**
    - [ ] Invalid filetype shows error
    - [ ] Very large file shows error
    - [ ] Network error shows message
    - [ ] Invalid PDF shows viewer error
    - [ ] Server down shows error

---

## 6. Mobile Browser Testing ✅

### Chrome DevTools Mobile Emulation

1. **Open DevTools**: F12 or Cmd+Option+I
2. **Enable Device Mode**: Click device icon (Cmd+Shift+M)
3. **Select Devices to Test**:
   - iPhone 12
   - iPhone SE
   - iPad
   - Pixel 5
   - Galaxy Tab

### Test Cases

#### Portrait Orientation (Vertical)
- [ ] Header fits without horizontal scroll
- [ ] Upload card is responsive
- [ ] Buttons stack properly
- [ ] Text is readable (no zooming needed)
- [ ] No content cut off
- [ ] Touch targets are sizes properly (44px+ minimum)

#### Landscape Orientation (Horizontal)
- [ ] Layout adjusts for wider view
- [ ] Controls reorganize horizontally where possible
- [ ] PDF viewer uses full width
- [ ] No content overflow
- [ ] Navigation buttons accessible

#### Responsiveness at Key Breakpoints
```
[] 400px - Extra small phones (iPhone SE)
[] 600px - Small phones (iPhone 12)
[] 768px - Tablets
[] 900px - Desktop/IPad Pro
```

---

## 7. Performance Verification ✅

### Load Time Tests

1. **First Paint**
   - [ ] DevTools → Lighthouse → Run audit
   - [ ] First Paint < 1 second
   - [ ] Largest Contentful Paint < 2 seconds

2. **Bundle Sizes**
   - [ ] Main JS < 600 KB
   - [ ] CSS < 10 KB
   - [ ] Total gzipped < 200 KB

3. **Memory Usage**
   - [ ] Chrome DevTools → Memory
   - [ ] Initial heap < 10 MB
   - [ ] After PDF load < 30 MB
   - [ ] No memory leaks on repeated uploads

---

## 8. Feature Verification ✅

### Drag and Drop
```
[✓] File selector opens
[✓] File selection updates UI
[✓] Drag over highlights zone
[✓] Drop accepts file
[✓] Multiple attempts work
```

### Upload Process
```
[✓] Shows loading spinner
[✓] Spinner rotates smoothly
[✓] Loading message appears
[✓] Server response received
[✓] Spinner disappears
[✓] Viewer loads
```

### PDF Viewing
```
[✓] PDF renders correctly
[✓] Multiple pages load
[✓] Page navigation works
[✓] Zoom controls function
[✓] Canvas renders clearly
```

### Error Handling
```
[✓] Non-PDF error message
[✓] Size limit error message
[✓] Network error message
[✓] Invalid PDF error message
[✓] User can retry after error
```

---

## 9. Accessibility Testing ✅

### Keyboard Navigation
```bash
# Test keyboard-only navigation (no mouse)
1. Open app
2. Tab through elements
3. Enter to activate buttons
4. Space to toggle inputs

[✓] All controls reachable via Tab
[✓] Buttons activatable with Enter
[✓] Focus indicators visible
[✓] No keyboard traps
```

### Screen Reader (VoiceOver on macOS)
```bash
# Enable: System Preferences → Accessibility → VoiceOver

[✓] Page title announced
[✓] Instructions read aloud
[✓] Button labels announced
[✓] Error messages announced
[✓] Form labels announced
```

### Color Contrast
```bash
# DevTools → Accessibility → Check contrast ratios

[✓] Text contrast ratio ≥ 4.5:1 (normal text)
[✓] Large text contrast ratio ≥ 3:1
[✓] Buttons contrast ≥ 4.5:1
[✓] No color-only indicators
```

---

## 10. Cross-Browser Testing ✅

### Desktop Browsers

| Browser | Version | Status | Notes |
|---------|---------|--------|-------|
| Chrome | 90+ | [ ] | Use Chromium rendering |
| Firefox | 88+ | [ ] | Uses Firefox engine |
| Safari | 14+ | [ ] | WebKit rendering |
| Edge | 90+ | [ ] | Chromium-based |

### Mobile Browsers

| Browser | Version | Status | Notes |
|---------|---------|--------|-------|
| iOS Safari | 14+ | [ ] | Apple's render engine |
| Chrome Mobile | 90+ | [ ] | Android Chrome |
| Firefox Mobile | 88+ | [ ] | Android Firefox |
| Samsung Internet | 14+ | [ ] | Tizen browser |

---

## 11. Security Verification ✅

### HTTPS/TLS
```bash
# When deployed to production HTTPS server
[✓] Certificate is valid
[✓] No mixed content warnings
[✓] Secure flag on cookies (if any)
[✓] No hardcoded credentials
```

### Content Security Policy
```bash
# DevTools → Network
[✓] No CSP violations
[✓] No inline scripts
[✓] All resources from trusted sources
[✓] PDF.js worker loads correctly
```

### File Validation
```bash
[✓] Non-PDF files rejected
[✓] Oversized files rejected
[✓] Empty files rejected
[✓] Corrupted files handled gracefully
```

---

## 12. Production Readiness ✅

### Build Artifacts
```bash
npm run build

# Verify dist/ folder contains:
[✓] index.html
[✓] assets/index-*.css
[✓] assets/index-*.js
```

### Environment Variables
```bash
# Verify .env file setup
[✓] VITE_API_URL points to production server
[✓] VITE_API_TIMEOUT set appropriately
[✓] VITE_PDF_MAX_SIZE configured
[✓] No secrets in version control
```

### Deployment Checklist
```bash
[✓] Build succeeds without errors
[✓] No console warnings/errors
[✓] All tests pass
[✓] Production bundle tested
[✓] Environment variables configured
[✓] API endpoints verified
[✓] Security headers reviewed
[✓] Analytics tracking ready (if needed)
[✓] Error monitoring configured (if needed)
[✓] Documentation updated
```

---

## 13. Common Issues & Solutions

### Issue: "Port already in use"
```bash
# Find and kill process on port
lsof -ti:5173 | xargs kill -9
lsof -ti:3001 | xargs kill -9

# Or use different ports
PORT=5174 npm run dev
```

### Issue: "PDF fails to render"
```bash
# Check PDF.js worker is loaded
1. Open DevTools → Network tab
2. Search for "pdf.worker"
3. Should be 200 OK response
4. If 404, check pdfjs-dist installation
```

### Issue: "Upload fails silently"
```bash
# Debug upload process
1. Open DevTools → Network tab
2. Upload PDF
3. Check /sign request
4. Verify response is JSON with base64
5. Check console for errors
```

### Issue: "Console errors on mobile"
```bash
# Connect mobile device for debugging
# (iOS): Open Safari → Develop → [Device] → [URL]
# (Android): Open Chrome → chrome://inspect

# Debug touch events and viewport issues
```

---

## 14. Performance Profiling

### Profile JavaScript Performance
```bash
1. Open DevTools → Performance tab
2. Click record (red circle)
3. Interact with app (upload, navigate)
4. Stop recording
5. Review flame chart for bottlenecks
```

### Profile PDF Rendering
```bash
1. Upload large PDF
2. DevTools → Performance → Record
3. Navigate through pages
4. Check time for renderPage operations
```

---

## Test Results Template

```markdown
## Test Run: [Date]

### Device: [Desktop/Mobile/Tablet]
- Browser: [Name] [Version]
- OS: [macOS/Windows/iOS/Android]
- Viewport: [Resolution]

### Upload Test: [PASS/FAIL]
- File selection: PASS
- Drag and drop: PASS
- Error handling: PASS

### Viewer Test: [PASS/FAIL]
- PDF renders: PASS
- Navigation: PASS
- Zoom: PASS

### Performance: [PASS/FAIL]
- Load time: PASS
- Memory usage: PASS
- Responsiveness: PASS

### Overall Status: [PASS/FAIL]

### Notes:
- Any issues encountered
- Screenshots of failures
- Suggestions for improvement
```

---

## Final Verification

Run this command to ensure everything works:

```bash
# 1. Clean install
rm -rf node_modules package-lock.json
npm install

# 2. Type check
npx tsc --noEmit

# 3. Build
npm run build

# 4. Start dev environment
npm run dev-full

# 5. Open browser
# http://localhost:5173

# 6. Test upload with sample PDF
# (Use any existing PDF file)

# All working? You're ready for production! 🚀
```

---

## Success Criteria

✅ All tests pass  
✅ No console errors  
✅ Performance acceptable  
✅ Mobile responsive  
✅ Accessibility verified  
✅ Security reviewed  
✅ Build succeeds  
✅ Deployment ready  

**You're good to go!** 🎉
