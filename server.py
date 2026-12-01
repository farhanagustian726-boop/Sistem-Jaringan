"""Server lokal sederhana untuk menjalankan NetLab tanpa hosting atau akun."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
import webbrowser

HOST = "127.0.0.1"
PORT = 8000
ROOT = Path(__file__).resolve().parent

if __name__ == "__main__":
    os.chdir(ROOT)
    url = f"http://{HOST}:{PORT}"
    print(f"NetLab berjalan di {url}")
    print("Tekan Ctrl+C untuk menghentikan server.")
    try:
        webbrowser.open(url)
    except Exception:
        pass
    ThreadingHTTPServer((HOST, PORT), SimpleHTTPRequestHandler).serve_forever()
