"""
app.py — Dokumentasi logika simulasi edukasi
File ini bukan server. Web berjalan 100% di browser tanpa app.py.
Isinya fungsi murni untuk memahami rumus di balik Speed Test,
aliran paket data, dan klasifikasi topologi. Jalankan: python app.py
"""

import random


def simulasi_speed_test() -> dict:
    """Menghasilkan angka acak yang menyerupai hasil speed test rumahan.

    Return dict dengan download (Mbps), upload (Mbps), ping (ms),
    dan kategori Lambat / Sedang / Cepat.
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
    """Urutan node yang dilalui paket data dalam simulasi.

    Client -> Switch -> Router -> Server, dengan deskripsi tiap tahap.
    """
    return [
        {"node": "Client", "aksi": "Mengirim data ke Switch"},
        {"node": "Switch", "aksi": "Meneruskan data ke Router"},
        {"node": "Router", "aksi": "Memilih jalur terbaik ke Server"},
        {"node": "Server", "aksi": "Menerima data dan mengirim balasan"},
    ]


def klasifikasi_topologi(nama: str) -> dict:
    """Mengembalikan kelebihan dan kekurangan topologi jaringan."""
    data = {
        "bus": {
            "kelebihan": ["Hemat kabel", "Murah"],
            "kekurangan": ["Satu kabel putus = jaringan mati", "Lambat saat ramai"],
        },
        "star": {
            "kelebihan": ["Mudah dikelola", "Kerusakan node tidak ganggu node lain"],
            "kekurangan": ["Bergantung pada switch pusat", "Butuh banyak kabel"],
        },
        "ring": {
            "kelebihan": ["Aliran data teratur", "Tidak ada tabrakan data"],
            "kekurangan": ["Satu node rusak bisa ganggu ring", "Lambat saat node banyak"],
        },
        "mesh": {
            "kelebihan": ["Sangat andal", "Banyak jalur alternatif"],
            "kekurangan": ["Butuh banyak kabel", "Biaya tinggi"],
        },
        "tree": {
            "kelebihan": ["Skalabel untuk jaringan besar", "Mudah menambah cabang"],
            "kekurangan": ["Konfigurasi kompleks", "Ketergantungan pada node utama"],
        },
    }
    return data.get(nama.lower(), {"kelebihan": [], "kekurangan": []})


if __name__ == "__main__":
    print("=== Speed Test ===")
    for k, v in simulasi_speed_test().items():
        print(f"  {k}: {v}")

    print("\n=== Jalur Paket Data ===")
    for i, langkah in enumerate(jalur_paket_data(), 1):
        print(f"  {i}. {langkah['node']} — {langkah['aksi']}")

    print("\n=== Topologi Star ===")
    star = klasifikasi_topologi("star")
    print("  Kelebihan:", ", ".join(star["kelebihan"]))
    print("  Kekurangan:", ", ".join(star["kekurangan"]))
