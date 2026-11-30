"""
app.py — Backend Lokal Edukasi Jaringan (Python)
Jalankan: python app.py
Akses: http://localhost:8000 (via server lokal di Termux/PC)
"""

from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse, parse_qs
import json
import random

# ==========================================
# DATA & LOGIKA SIMULASI (Bisa dikembangkan)
# ==========================================
MATERI = {
    "pengertian": {
        "title": "Pengertian Sistem Jaringan",
        "icon": "🌐",
        "desc": "Kumpulan komputer yang saling terhubung untuk berbagi data dan sumber daya.",
        "html": "<p>Sistem jaringan komputer adalah kumpulan dua atau lebih komputer yang saling terhubung...</p>"
    },
    "jenis": {
        "title": "Jenis-Jenis Jaringan",
        "icon": "📡",
        "desc": "PAN, LAN, MAN, WAN, WLAN",
        "html": "<ul><li><strong>PAN:</strong> Personal Area Network</li>...</ul>"
    },
    # Tambahkan materi lain di sini...
}

TOPOLOGI = {
    "bus": "Topologi Bus menggunakan satu kabel utama...",
    "star": "Topologi Star menghubungkan semua perangkat ke perangkat pusat...",
    # dst...
}

# Status simulasi di memori (tanpa database)
state = {
    "sim_status": "idle",
    "speed_result": None
}

# ==========================================
# HANDLER SERVER
# ==========================================
class RequestHandler(BaseHTTPRequestHandler):
    def _send_json(self, data, status=200):
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def _send_file(self, filename):
        try:
            with open(filename, 'rb') as f:
                content = f.read()
            self.send_response(200)
            if filename.endswith('.html'):
                self.send_header('Content-Type', 'text/html')
            elif filename.endswith('.css'):
                self.send_header('Content-Type', 'text/css')
            elif filename.endswith('.js'):
                self.send_header('Content-Type', 'application/javascript')
            self.end_headers()
            self.wfile.write(content)
        except FileNotFoundError:
            self.send_response(404)
            self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        query = parse_qs(parsed.query)

        # 1. Serve file statis (HTML/CSS/JS)
        if path == '/':
            return self._send_file('index.html')
        elif path == '/style.css':
            return self._send_file('style.css')
        elif path == '/script.js':
            return self._send_file('script.js')

        # 2. API: Ambil Materi
        elif path == '/api/materi':
            return self._send_json(MATERI)

        # 3. API: Ambil Topologi
        elif path == '/api/topologi':
            return self._send_json(TOPOLOGI)

        # 4. API: Simulasi Kirim Data
        elif path == '/api/simulasi':
            if state["sim_status"] == "idle":
                state["sim_status"] = "running"
                return self._send_json({"status": "started", "message": "Paket data sedang dikirim..."})
            else:
                return self._send_json({"status": "wait", "message": "Simulasi sedang berjalan..."})

        # 5. API: Speed Test
        elif path == '/api/speedtest':
            dl = round(random.uniform(15.0, 90.0), 1)
            ul = round(random.uniform(3.0, 33.0), 1)
            ping = random.randint(8, 53)
            if dl < 25: kat = "Lambat"
            elif dl < 60: kat = "Sedang"
            else: kat = "Cepat"
            
            result = {"download": dl, "upload": ul, "ping": ping, "kategori": kat}
            state["speed_result"] = result
            return self._send_json(result)

        # 6. API: Reset Simulasi
        elif path == '/api/reset':
            state["sim_status"] = "idle"
            state["speed_result"] = None
            return self._send_json({"status": "reset"})

        else:
            self.send_response(404)
            self.end_headers()

if __name__ == "__main__":
    PORT = 8000
    server = HTTPServer(('0.0.0.0', PORT), RequestHandler)
    print(f"Server edukasi jaringan berjalan di http://localhost:{PORT}")
    print("Tekan CTRL+C untuk menghentikan.")
    server.serve_forever()
