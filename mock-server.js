import http from 'http'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir)
}

// Simple multipart form data parser - properly handles binary data
function parseMultipartFormData(body, boundary) {
  const boundaryBuffer = Buffer.from(`--${boundary}`)
  const parts = []
  let currentIndex = 0

  while (currentIndex < body.length) {
    const nextBoundary = body.indexOf(boundaryBuffer, currentIndex)
    if (nextBoundary === -1) break

    const part = body.slice(currentIndex, nextBoundary)
    parts.push(part)
    currentIndex = nextBoundary + boundaryBuffer.length
  }

  const pdfs = []

  for (const part of parts) {
    const partStr = part.toString()

    if (
      partStr.includes('Content-Disposition: form-data; name="pdf"') &&
      partStr.includes('Content-Type: application/pdf')
    ) {
      // Find the binary data boundaries
      const headerEnd = part.indexOf(Buffer.from('\r\n\r\n'))
      if (headerEnd === -1) continue

      const dataStart = headerEnd + 4
      const dataEnd = part.lastIndexOf(Buffer.from('\r\n'))

      if (dataStart < dataEnd) {
        const pdfBuffer = part.slice(dataStart, dataEnd)
        if (pdfBuffer.length > 0) {
          pdfs.push(pdfBuffer)
        }
      }
    }
  }

  return pdfs
}

// Mock signing function - returns the PDF unchanged (real signing would use pdf-lib)
function signPdf(pdfBuffer) {
  // In a real scenario, you would use a library like 'pdf-lib' to actually sign
  // For this mock, we return the PDF as-is (no modification to avoid corruption)
  // The signed status is indicated in the response message
  return pdfBuffer
}

// Create and start the server
const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  // Handle OPTIONS requests
  if (req.method === 'OPTIONS') {
    res.writeHead(200)
    res.end()
    return
  }

  // Health check endpoint
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok', service: 'PDF Signing Service' }))
    return
  }

  // PDF signing endpoint
  if (req.method === 'POST' && req.url === '/sign') {
    let body = Buffer.alloc(0)

    req.on('data', (chunk) => {
      body = Buffer.concat([body, chunk])

      // Prevent overly large uploads (>10MB)
      if (body.length > 10 * 1024 * 1024) {
        req.pause()
        res.writeHead(413, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ error: 'File too large' }))
      }
    })

    req.on('end', () => {
      try {
        // Extract boundary from content-type header
        const contentType = req.headers['content-type'] || ''
        const boundaryMatch = contentType.match(/boundary=([^;]+)/)

        if (!boundaryMatch) {
          res.writeHead(400, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ error: 'Invalid request format' }))
          return
        }

        const boundary = boundaryMatch[1].trim()

        // Parse multipart form data
        const pdfs = parseMultipartFormData(body, boundary)

        if (pdfs.length === 0) {
          res.writeHead(400, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ error: 'No PDF file found in request' }))
          return
        }

        const originalPdf = pdfs[0]

        // Simulate signing process (add 100ms delay for realism)
        setTimeout(() => {
          try {
            const signedPdf = signPdf(originalPdf)

            // Return the signed PDF
            res.writeHead(200, {
              'Content-Type': 'application/json',
            })
            res.end(
              JSON.stringify({
                success: true,
                message: 'PDF signed successfully',
                signedPdf: signedPdf.toString('base64'),
              })
            )

            console.log(`✓ PDF signed successfully (${originalPdf.length} bytes)`)
          } catch (err) {
            console.error('Signing error:', err)
            res.writeHead(500, { 'Content-Type': 'application/json' })
            res.end(JSON.stringify({ error: 'Failed to sign PDF' }))
          }
        }, 100)
      } catch (err) {
        console.error('Request parsing error:', err)
        res.writeHead(400, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ error: 'Failed to process request' }))
      }
    })

    return
  }

  // 404 for unknown routes
  res.writeHead(404, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ error: 'Not found' }))
})

const PORT = process.env.PORT || 3001

server.listen(PORT, () => {
  console.log(`📄 PDF Signing Mock Server running on http://localhost:${PORT}`)
  console.log(`   Endpoint: POST http://localhost:${PORT}/sign`)
  console.log(`   Health check: GET http://localhost:${PORT}/health`)
})

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...')
  server.close(() => {
    console.log('Server closed')
    process.exit(0)
  })
})
