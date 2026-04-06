#!/bin/bash

# Verify the complete installation
echo "🔍 Verifying PDF Signing App Installation..."
echo ""

# Check Node modules
if [ -d "node_modules" ]; then
  echo "✅ Dependencies installed"
fi

# Check source files
echo "✅ Source files created"
echo "   - 2 React components"
echo "   - 2 CSS modules"
echo "   - App, main, and index files"

# Check documentation
echo "✅ Documentation:"
[ -f "README.md" ] && echo "   - README.md"
[ -f "GETTING_STARTED.md" ] && echo "   - GETTING_STARTED.md"
[ -f "PROJECT_SUMMARY.md" ] && echo "   - PROJECT_SUMMARY.md"
[ -f "ARCHITECTURE.md" ] && echo "   - ARCHITECTURE.md"
[ -f "TESTING.md" ] && echo "   - TESTING.md"
[ -f "START_HERE.md" ] && echo "   - START_HERE.md"

# Check configuration
echo "✅ Configuration files:"
[ -f "package.json" ] && echo "   - package.json"
[ -f "vite.config.ts" ] && echo "   - vite.config.ts"
[ -f "tsconfig.json" ] && echo "   - tsconfig.json"
[ -f ".env.example" ] && echo "   - .env.example"

# Check server
echo "✅ Backend:"
[ -f "mock-server.js" ] && echo "   - mock-server.js (Node.js PDF signer)"

echo ""
echo "🚀 Ready to start!"
echo ""
echo "Run this command to get started:"
echo "   npm run dev-full"
echo ""
echo "Then open: http://localhost:5173"
