#!/bin/bash
# Generate a sample PDF for testing the PDF signing app
# This creates a simple text-based PDF without any dependencies

# Create a minimal PDF file
cat > sample.pdf << 'EOF'
%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length 196 >>
stream
BT
/F1 12 Tf
50 750 Td
(Welcome to Scanovate PDF Signing Test) Tj
0 -30 Td
(This is a sample PDF for testing the application.) Tj
0 -30 Td
(Document Information:) Tj
0 -20 Td
(- Created: Sample Test) Tj
0 -20 Td
(- Format: PDF 1.4) Tj
0 -20 Td
(- Status: Ready for Signing) Tj
0 -40 Td
(Upload this PDF to the application to test:) Tj
0 -20 Td
(1. File upload functionality) Tj
0 -20 Td
(2. Mock server integration) Tj
0 -20 Td
(3. PDF viewing and controls) Tj
ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000273 00000 n 
0000000519 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
596
%%EOF
EOF

echo "✓ Sample PDF created: sample.pdf"
echo ""
echo "Usage:"
echo "1. Drag sample.pdf into the app's upload zone, OR"
echo "2. Click 'Choose File' and select sample.pdf, OR"
echo "3. Test with curl:"
echo "   curl -F 'pdf=@sample.pdf' http://localhost:3001/sign"
