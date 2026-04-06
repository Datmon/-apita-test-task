# PDF Signing Mobile App - Scanovate

A modern, mobile-responsive web application for uploading PDFs, digitally signing them via a mock server, and viewing the signed documents.

## Features

✅ **Mobile-First Design** - Fully responsive UI optimized for phones, tablets, and desktops  
✅ **PDF Upload** - Drag-and-drop or click-to-upload functionality  
✅ **Mock Server** - Simulates PDF signing backend service  
✅ **PDF Viewer** - Built-in viewer with zoom, navigation, and page controls  
✅ **TypeScript** - Type-safe React application  
✅ **Modern Stack** - Vite + React 18 + TypeScript  

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **PDF Library**: pdf.js (Mozilla)
- **Styling**: CSS Modules with responsive design
- **Backend (Mock)**: Node.js HTTP server

## Project Structure

```
.
├── src/
│   ├── components/
│   │   ├── PDFUploader.tsx      # PDF upload component
│   │   └── PDFViewer.tsx        # PDF viewer with controls
│   ├── styles/
│   │   ├── PDFUploader.module.css
│   │   └── PDFViewer.module.css
│   ├── App.tsx                  # Main application component
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── mock-server.js               # Mock PDF signing server
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── package.json
└── index.html
```

## Installation

### Prerequisites

- Node.js 16+ and npm (or yarn)

### Setup

1. **Install dependencies**

```bash
npm install
```

2. **Start development environment**

You can run both the frontend and mock server concurrently:

```bash
npm run dev-full
```

Or run them separately:

```bash
# Terminal 1: Frontend development server
npm run dev

# Terminal 2: Mock signing server
npm run mock-server
```

The app will be available at `http://localhost:5173`  
The mock server will be available at `http://localhost:3001`

## Usage

1. **Upload a PDF**
   - Click "Choose File" or drag a PDF into the upload zone
   - Supported formats: PDF only
   - Maximum file size: 10 MB

2. **View Signed PDF**
   - Once uploaded, the PDF is sent to the mock server for signing
   - The signed PDF is displayed in the viewer

3. **Navigate & Zoom**
   - Use Previous/Next buttons to navigate pages
   - Use +/- buttons or type a page number to go to specific pages
   - Zoom in/out with the zoom controls
   - Click "Reset Zoom" to return to default zoom level

4. **Upload Another**
   - Click "Upload Another PDF" to start over

## Development

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## API Documentation

### Mock Server Endpoints

#### Health Check

```
GET /health
```

Response:
```json
{
  "status": "ok",
  "service": "PDF Signing Service"
}
```

#### Sign PDF

```
POST /sign
Content-Type: multipart/form-data

{
  "pdf": <binary PDF file>
}
```

Response:
```json
{
  "success": true,
  "message": "PDF signed successfully",
  "signedPdf": "<base64-encoded PDF>"
}
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Works on:
- Desktop browsers
- Mobile browsers (iOS Safari, Chrome Mobile, etc.)
- Tablets (iPad, Android tablets, etc.)

## Responsive Breakpoints

- **Desktop**: 900px and above
- **Tablet**: 768px - 899px
- **Mobile**: 600px - 767px
- **Small Mobile**: Below 600px
- **Extra Small**: Below 400px

## File Size Limits

- Maximum upload: 10 MB
- PDF viewer optimized for files up to 50 MB

## Error Handling

The app handles:
- Invalid file types (non-PDF)
- Files exceeding size limits
- Network errors during upload
- PDF rendering errors
- Missing API connection

## Security Considerations

- Client-side file validation before upload
- PDF.js runs in a sandboxed environment
- No files are stored permanently (in-memory only)
- API requests use standard CORS headers

## Future Enhancements

- Real PDF signing with digital certificates
- Multi-file batch signing
- Document history and tracking
- Custom branding options
- Email delivery of signed documents
- Biometric authentication integration
- Advanced audit logging

## Troubleshooting

### Mock server not starting
- Ensure port 3001 is available
- Check Node.js version (16+ required)

### PDF fails to load
- Verify the PDF is valid
- Check browser console for errors
- Try a different PDF file

### Mobile view issues
- Clear browser cache
- Try in incognito mode
- Check viewport settings

## License

Developed for Scanovate - Secure Identity Verification Platform

## Support

For issues or questions, contact the development team.
