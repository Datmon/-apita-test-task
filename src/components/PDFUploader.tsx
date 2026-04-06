import { useState } from 'react'
import styles from '../styles/PDFUploader.module.css'

interface PDFUploaderProps {
  onPdfSigned: (url: string) => void
}

export default function PDFUploader({
  onPdfSigned,
}: PDFUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const validateFile = (file: File): boolean => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a valid PDF file.')
      return false
    }
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      setError('File size must be less than 10MB.')
      return false
    }
    return true
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    setError(null)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (validateFile(file)) {
        uploadPdf(file)
      }
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      const file = files[0]
      if (validateFile(file)) {
        uploadPdf(file)
      }
    }
  }

  const uploadPdf = async (file: File) => {
    setIsUploading(true)
    setFileName(file.name)

    try {
      const formData = new FormData()
      formData.append('pdf', file)

      const response = await fetch('/api/sign', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to sign PDF. Please try again.')
      }

      const data = await response.json()
      
      // Decode base64 PDF from server response
      const binaryString = atob(data.signedPdf)
      const bytes = new Uint8Array(binaryString.length)
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i)
      }
      
      const signedPdfUrl = URL.createObjectURL(
        new Blob([bytes], { type: 'application/pdf' })
      )
      onPdfSigned(signedPdfUrl)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An error occurred. Please try again.'
      )
      setFileName(null)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className={styles.uploader}>
      <div className={styles.uploadCard}>
        <h2>Upload Your PDF</h2>
        <p className={styles.description}>
          Upload a PDF document to be securely signed by our platform
        </p>

        <div
          className={`${styles.dropZone} ${isDragging ? styles.dragging : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className={styles.dropZoneContent}>
            <svg
              className={styles.uploadIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p className={styles.dropText}>
              Drag and drop your PDF here
            </p>
            <p className={styles.orText}>or</p>
            <label className={styles.fileInputLabel}>
              Choose File
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileInput}
                disabled={isUploading}
                className={styles.fileInput}
              />
            </label>
          </div>
        </div>

        {fileName && !isUploading && (
          <div className={styles.selectedFile}>
            <span>✓ Selected: {fileName}</span>
          </div>
        )}

        {isUploading && (
          <div className={styles.uploadingStatus}>
            <div className={styles.spinner} />
            <span>Signing your PDF...</span>
          </div>
        )}

        {error && (
          <div className={styles.errorMessage}>
            <span>⚠ {error}</span>
          </div>
        )}

        <div className={styles.fileInfo}>
          <p>Accepted format: PDF</p>
          <p>Maximum size: 10 MB</p>
        </div>
      </div>
    </div>
  )
}
