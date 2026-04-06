import { useState } from 'react'
import PDFUploader from './components/PDFUploader'
import PDFViewer from './components/PDFViewer'
import './App.css'

function App() {
  const [signedPdfUrl, setSignedPdfUrl] = useState<string | null>(null)

  const handlePdfSigned = (url: string) => {
    setSignedPdfUrl(url)
  }

  const handleReset = () => {
    setSignedPdfUrl(null)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Scanovate PDF Signing</h1>
        <p className="subtitle">Secure document signing on mobile</p>
      </header>

      <main className="app-main">
        {!signedPdfUrl ? (
          <PDFUploader
            onPdfSigned={handlePdfSigned}
          />
        ) : (
          <div className="viewer-container">
            <PDFViewer pdfUrl={signedPdfUrl} />
            <button className="reset-button" onClick={handleReset}>
              Upload Another PDF
            </button>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Scanovate. Secure identity verification.</p>
      </footer>
    </div>
  )
}

export default App
