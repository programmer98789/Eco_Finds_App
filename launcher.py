#!/usr/bin/env python3
"""
EcoFinds Marketplace Local Development Server
A simple Python launcher to serve the application locally for development and testing.
"""

import http.server
import socketserver
import webbrowser
import os
import sys
import socket
from pathlib import Path

class EcoFindsHandler(http.server.SimpleHTTPRequestHandler):
    """Custom handler with CORS support and proper MIME types"""
    
    def end_headers(self):
        # Enable CORS for local development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        super().end_headers()
    
    def guess_type(self, path):
        """Override to ensure proper MIME types"""
        mimetype, encoding = super().guess_type(path)
        if path.endswith('.js'):
            return 'application/javascript', encoding
        elif path.endswith('.css'):
            return 'text/css', encoding
        elif path.endswith('.html'):
            return 'text/html', encoding
        return mimetype, encoding

def find_free_port(start_port=8000, max_attempts=10):
    """Find a free port starting from start_port"""
    for port in range(start_port, start_port + max_attempts):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(('localhost', port))
                return port
            except OSError:
                continue
    return None

def main():
    """Main launcher function"""
    print("🌱 EcoFinds Marketplace Development Server")
    print("=" * 50)
    
    # Find the application directory
    app_dir = Path(__file__).parent
    if not (app_dir / "index.html").exists():
        print("❌ Error: index.html not found in current directory")
        print("Please ensure you're running this script from the application directory")
        sys.exit(1)
    
    # Change to application directory
    os.chdir(app_dir)
    
    # Find a free port
    port = find_free_port()
    if port is None:
        print("❌ Error: Could not find a free port between 8000-8010")
        sys.exit(1)
    
    # Start the server
    try:
        with socketserver.TCPServer(("localhost", port), EcoFindsHandler) as httpd:
            url = f"http://localhost:{port}"
            print(f"✅ Server starting on {url}")
            print(f"📱 Application: EcoFinds - Sustainable Second-Hand Marketplace")
            print(f"📂 Serving directory: {app_dir}")
            print("\n🔗 Opening browser...")
            print(f"   Direct link: {url}")
            print("\n📋 Test Accounts:")
            print("   Email: john@example.com | Password: password123")
            print("   Email: sarah@example.com | Password: password123")
            print("\n🛑 Press Ctrl+C to stop the server")
            print("=" * 50)
            
            # Open browser
            webbrowser.open(url)
            
            # Start serving
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n\n🛑 Server stopped by user")
        print("Thanks for using EcoFinds! 🌱")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()