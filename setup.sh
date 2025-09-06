#!/bin/bash

# EcoFinds Marketplace - Quick Setup Script
# This script helps you get started with the EcoFinds application

echo "🌱 EcoFinds Marketplace - Quick Setup"
echo "===================================="

# Check if Python is available
if ! command -v python3 &> /dev/null && ! command -v python &> /dev/null; then
    echo "❌ Python is not installed. Please install Python 3.7+ first."
    echo "   Download from: https://www.python.org/downloads/"
    exit 1
fi

# Determine Python command
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
else
    PYTHON_CMD="python"
fi

echo "✅ Python found: $PYTHON_CMD"

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ index.html not found. Please run this script from the ecofinds-marketplace directory."
    exit 1
fi

echo "✅ EcoFinds application files found"

# Make launcher executable (Unix/Mac only)
if [[ "$OSTYPE" == "linux-gnu"* ]] || [[ "$OSTYPE" == "darwin"* ]]; then
    chmod +x launcher.py
    echo "✅ Made launcher.py executable"
fi

# Start the application
echo ""
echo "🚀 Starting EcoFinds Marketplace..."
echo "   This will open your web browser automatically"
echo "   If it doesn't open, go to: http://localhost:8000"
echo ""
echo "📋 Test Accounts:"
echo "   Email: john@example.com | Password: password123"
echo "   Email: sarah@example.com | Password: password123"
echo ""
echo "🛑 Press Ctrl+C to stop the server when done"
echo ""

# Run the launcher
$PYTHON_CMD launcher.py
