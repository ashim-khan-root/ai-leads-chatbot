"""
Chatbot Lead Capture Server
Handles incoming leads, stores them, and can forward to WhatsApp/email.
"""

import json
import os
from datetime import datetime
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse
from pathlib import Path

LEADS_FILE = Path(__file__).parent / "leads.json"
PORT = 8800

class LeadHandler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == "/api/lead":
            content_len = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_len)
            data = json.loads(body)
            data["captured_at"] = datetime.now().isoformat()

            leads = []
            if LEADS_FILE.exists():
                leads = json.loads(LEADS_FILE.read_text())
            leads.append(data)
            LEADS_FILE.write_text(json.dumps(leads, indent=2))

            print(f"\n  NEW LEAD: {data.get('name', '?')} — {data.get('phone', '?')}")
            print(f"  Service: {data.get('service', '?')} | Property: {data.get('property', '?')}")
            print(f"  Saved to: {LEADS_FILE}\n")

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(json.dumps({"ok": True, "id": data["captured_at"]}).encode())
            return

        if self.path == "/api/leads":
            leads = []
            if LEADS_FILE.exists():
                leads = json.loads(LEADS_FILE.read_text())
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(json.dumps(leads).encode())
            return

        self.send_response(404)
        self.end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        if self.path.startswith("/api/"):
            self.do_POST()
            return
        super().do_GET()

    def translate_path(self, path):
        root = Path(__file__).parent
        return str(root / path.lstrip("/").split("?")[0])


if __name__ == "__main__":
    print(f"\n  Chatbot Server running at http://localhost:{PORT}")
    print(f"  Dashboard: http://localhost:{PORT}/dashboard.html")
    print(f"  Leads stored: {LEADS_FILE}\n")
    server = HTTPServer(("0.0.0.0", PORT), LeadHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  Server stopped.")
        server.server_close()
