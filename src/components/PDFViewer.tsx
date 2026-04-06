import { useState, useEffect } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import styles from '../styles/PDFViewer.module.css'

interface PDFViewerProps {
  pdfUrl: string
}

export default function PDFViewer({ pdfUrl }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number>(0)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [scale, setScale] = useState(1.2)

  // Set up PDF.js worker
  useEffect(() => {
    pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl
  }, [])

  useEffect(() => {
    const loadPdf = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const pdf = await pdfjsLib.getDocument(pdfUrl).promise
        setNumPages(pdf.numPages)
        setCurrentPage(1)
      } catch (err) {
        setError(
          'Failed to load PDF. Please ensure the file is valid.'
        )
        console.error('PDF loading error:', err)
      } finally {
        setIsLoading(false)
      }
    }

    loadPdf()
  }, [pdfUrl])

  const handleNextPage = () => {
    if (currentPage < numPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.2, 3))
  }

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.2, 0.5))
  }

  const handleResetZoom = () => {
    setScale(1.2)
  }

  return (
    <div className={styles.viewer}>
      <div className={styles.header}>
        <h2>PDF Signed Successfully!</h2>
        <p className={styles.subtitle}>Your document has been securely signed</p>
      </div>

      {error && (
        <div className={styles.errorMessage}>
          <span>⚠ {error}</span>
        </div>
      )}

      {!error && (
        <>
          <div className={styles.controls}>
            <div className={styles.navControls}>
              <button
                onClick={handlePrevPage}
                disabled={currentPage <= 1}
                className={styles.navButton}
              >
                ← Previous
              </button>

              <div className={styles.pageInfo}>
                <input
                  type="number"
                  min="1"
                  max={numPages}
                  value={currentPage}
                  onChange={(e) => {
                    const page = Math.max(
                      1,
                      Math.min(numPages, parseInt(e.target.value) || 1)
                    )
                    setCurrentPage(page)
                  }}
                  className={styles.pageInput}
                  disabled={isLoading}
                />
                <span> / {numPages}</span>
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage >= numPages}
                className={styles.navButton}
              >
                Next →
              </button>
            </div>

            <div className={styles.zoomControls}>
              <button
                onClick={handleZoomOut}
                disabled={scale <= 0.5}
                className={styles.zoomButton}
                title="Zoom Out"
              >
                −
              </button>
              <span className={styles.zoomLevel}>{Math.round(scale * 100)}%</span>
              <button
                onClick={handleZoomIn}
                disabled={scale >= 3}
                className={styles.zoomButton}
                title="Zoom In"
              >
                +
              </button>
              <button
                onClick={handleResetZoom}
                className={styles.resetButton}
                title="Reset Zoom"
              >
                Reset
              </button>
            </div>
          </div>

          <div className={styles.canvasContainer}>
            {isLoading ? (
              <div className={styles.loadingSpinner}>
                <div className={styles.spinner} />
                <p>Loading PDF...</p>
              </div>
            ) : (
              <PDFPage
                pdfUrl={pdfUrl}
                pageNumber={currentPage}
                scale={scale}
              />
            )}
          </div>
        </>
      )}
    </div>
  )
}

interface PDFPageProps {
  pdfUrl: string
  pageNumber: number
  scale: number
}

function PDFPage({ pdfUrl, pageNumber, scale }: PDFPageProps) {
  const [pageCanvas, setPageCanvas] = useState<string | null>(null)
  const [isRendering, setIsRendering] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const renderPage = async () => {
      try {
        setIsRendering(true)
        setError(null)

        const pdf = await pdfjsLib.getDocument(pdfUrl).promise
        const page = await pdf.getPage(pageNumber)

        const viewport = page.getViewport({ scale })
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d')!

        canvas.width = viewport.width
        canvas.height = viewport.height

        const renderContext = {
          canvasContext: context,
          viewport,
        }

        await page.render(renderContext).promise
        setPageCanvas(canvas.toDataURL())
      } catch (err) {
        setError('Failed to render PDF page.')
        console.error('PDF rendering error:', err)
      } finally {
        setIsRendering(false)
      }
    }

    renderPage()
  }, [pdfUrl, pageNumber, scale])

  if (error) {
    return <div className={styles.renderError}>{error}</div>
  }

  if (isRendering) {
    return (
      <div className={styles.renderingSpinner}>
        <div className={styles.spinner} />
      </div>
    )
  }

  return (
    <img
      src={pageCanvas || ''}
      alt={`Page ${pageNumber}`}
      className={styles.pdfPage}
    />
  )
}
