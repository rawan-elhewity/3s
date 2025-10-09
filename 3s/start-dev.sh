#!/bin/bash

echo "🚀 Starting 3S Safety Engineering Website..."
echo "========================================"

# Check if Node.js is installed
NODE_PATH="/usr/local/opt/node@18/bin/node"
NPM_PATH="/usr/local/opt/node@18/bin/npm"

if ! command -v node &> /dev/null && [ ! -f "$NODE_PATH" ]; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Run: brew install node@18"
    echo "   Then: echo 'export PATH=\"/usr/local/opt/node@18/bin:\$PATH\"' >> ~/.zshrc"
    exit 1
fi

# Use full path if command not found
if ! command -v node &> /dev/null; then
    alias node="$NODE_PATH"
    alias npm="$NPM_PATH"
fi

# Check Node.js version
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    NODE_CMD="node"
    NPM_CMD="npm"
else
    NODE_VERSION=$($NODE_PATH -v | cut -d'v' -f2 | cut -d'.' -f1)
    NODE_CMD="$NODE_PATH"
    NPM_CMD="$NPM_PATH"
fi

if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $($NODE_CMD -v)"
    exit 1
fi

echo "✅ Node.js version: $($NODE_CMD -v)"
echo "✅ npm version: $($NPM_CMD -v)"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    $NPM_CMD install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed successfully"
else
    echo "✅ Dependencies already installed"
fi

# Start development server
echo "🌐 Starting development server..."
echo "   Frontend will be available at: http://localhost:5173"
echo "   Admin panel will be available at: http://localhost:5173/admin"
echo ""
echo "💾 NEW: All data is now saved locally!"
echo "   - Add content in admin panel → appears instantly on website"
echo "   - Data persists between sessions"
echo "   - Use 'مسح البيانات' button in admin to reset"
echo ""
echo "📝 Note: The website uses localStorage for data persistence."
echo "   No backend server required for full functionality."
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

exec $NPM_CMD run dev