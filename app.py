"""
app.py — Dokumentasi logika edukasi Sistem Jaringan
Web berjalan 100% di browser. File ini hanya referensi logika
jika ingin dijalankan manual: python app.py
"""

import random


def simulasi_speed_test() -> dict:
    """Menghasilkan angka acak menyerupai hasil speed test rumahan."""
    download = round(random.uniform(15.0, 90.0), 1)
    upload = round(random.uniform(3.0, 33.0), 1)
    ping = random.randint(8, 53)

    if download < 25:
        kategori = "Lambat"
    elif download < 60:
        kategori = "Sedang"
    else:
        kategori = "Cepat"

    return {
        "download_mbps": download,
        "upload_mbps": upload,
        "ping_ms": ping,
        "kategori": kategori,
    }


def alur_paket_data() -> list:
    """Urutan node simulasi aliran data client ke server."""
    return [
        {"node": "Client", "aksi": "Mengirim data ke Switch"},
        {"node": "Switch", "aksi": "Meneruskan data ke Router"},
        {"node": "Router", "aksi": "Memilih jalur terbaik ke Server"},
        {"node": "Server", "aksi": "Menerima data dan mengirim balasan"},
    ]


def daftar_materi() -> list:
    """Daftar materi yang tersedia di website."""
    return [
        {"id": "lan", "judul": "LAN", "sub": "Local Area Network"},
        {"id": "man", "judul": "MAN", "sub": "Metropolitan Area Network"},
        {"id": "wan", "judul": "WAN", "sub": "Wide Area Network"},
        {"id": "router", "judul": "Router", "sub": "Pengarah paket data"},
        {"id": "switch", "judul": "Switch", "sub": "Penghubung LAN"},
        {"id": "topologi", "judul": "Topologi", "sub": "Bentuk jaringan"},
    ]


if __name__ == "__main__":
    print("=== Materi Tersedia ===")
    for m in daftar_materi():
        print(f"  {m['id']:<10} {m['judul']} — {m['sub']}")

    print("\n=== Simulasi Speed Test ===")
    for k, v in simulasi_speed_test().items():
        print(f"  {k}: {v}")

    print("\n=== Alur Paket Data ===")
    for i, step in enumerate(alur_paket_data(), 1):
        print(f"  {i}. {step['node']} — {step['aksi']}")
