#!/usr/bin/env python3
"""Simple HTTP server for Smart Crop Technologies prototype"""

import http.server
import socketserver
import os

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

os.chdir(os.path.dirname(os.path.abspath(__file__)))

with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
    print(f"✅ Smart Crop Technologies is running!")
    print(f"🌐 Open in browser: http://localhost:{PORT}")
    print(f"📱 Access from phone: http://YOUR_IP_ADDRESS:{PORT}")
    print(f"\nPress Ctrl+C to stop the server\n")
    httpd.serve_forever()
