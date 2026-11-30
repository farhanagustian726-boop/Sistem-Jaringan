"""
app.py — Dokumentasi logika simulasi (referensi edukasi)
File ini bukan server. Website berjalan 100% di browser tanpa app.py.
Isinya hanya fungsi murni untuk memahami rumus di balik fitur Speed Test
dan simulasi aliran data. Jalankan manual: python app.py
"""

import random


def simulasi_speed_test() -> dict:
    """Menghasilkan nilai acak yang menyerupai hasil speed test.

    Return dict berisi download (Mbps), upload (Mbps), dan ping (ms).
    Nilai rentang dipilih agar distribusinya realistis untuk jaringan
    rumahan di Indonesia.
    """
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


def jalur_paket_data() -> list:
    """Mengembalikan urutan node yang dilalui paket data.

    Client -> Switch -> Router -> Server, dengan deskripsi tiap tahap.
    """
    return [
        {"node": "Client", "aksi": "Mengirim data ke Switch"},
        {"node": "Switch", "aksi": "Meneruskan data ke Router"},
        {"node": "Router", "aksi": "Memilih jalur terbaik ke Server"},
        {"node": "Server", "aksi": "Menerima data, mengirim balasan"},
    ]


def hitung_kategori(download_mbps: float) -> str:
    """Klasifikasi kecepatan berdasarkan nilai download."""
    if download_mbps < 25:
        return "Lambat"
    if download_mbps < 60:
        return "Sedang"
    return "Cepat"


if __name__ == "__main__":
    print("=== Simulasi Speed Test ===")
    hasil = simulasi_speed_test()
    for k, v in hasil.items():
        print(f"  {k}: {v}")

    print("\n=== Jalur Paket Data ===")
    for i, langkah in enumerate(jalur_paket_data(), 1):
        print(f"  {i}. {langkah['node']} — {langkah['aksi']}")
