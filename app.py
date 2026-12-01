"""
app.py — Dokumentasi Logika Sistem Jaringan (Versi 65% Fungsional)
Web berjalan 100% di browser (HTML/CSS/JS). File ini hanya referensi logika
jika ingin dijalankan manual di terminal: python app.py
"""

import random

# ==========================================
# 1. LOGIKA SPEED TEST
# ==========================================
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

# ==========================================
# 2. LOGIKA TOPOLOGI JARINGAN
# ==========================================
def info_topologi(nama: str) -> dict:
    """Mengembalikan kelebihan dan kekurangan tiap topologi."""
    data = {
        "bus": {
            "deskripsi": "Menggunakan satu kabel utama (backbone).",
            "kelebihan": ["Hemat kabel", "Murah untuk jaringan kecil"],
            "kekurangan": ["Lambat saat ramai", "Satu kabel putus = jaringan mati"]
        },
        "star": {
            "deskripsi": "Semua perangkat terhubung ke satu pusat (switch/hub).",
            "kelebihan": ["Mudah dikelola", "Kerusakan satu node tidak ganggu node lain"],
            "kekurangan": ["Bergantung pada perangkat pusat", "Butuh lebih banyak kabel"]
        },
        "ring": {
            "deskripsi": "Data mengalir melingkar dari satu node ke node berikutnya.",
            "kelebihan": ["Aliran data teratur", "Tidak ada tabrakan data"],
            "kekurangan": ["Satu node rusak bisa ganggu ring", "Lambat saat node banyak"]
        },
        "mesh": {
            "deskripsi": "Setiap perangkat terhubung ke semua perangkat lain.",
            "kelebihan": ["Sangat andal", "Banyak jalur alternatif"],
            "kekurangan": ["Butuh banyak kabel", "Biaya tinggi"]
        },
        "tree": {
            "deskripsi": "Gabungan topologi bus dan star, berbentuk pohon bercabang.",
            "kelebihan": ["Skalabel untuk jaringan besar", "Mudah menambah cabang"],
            "kekurangan": ["Konfigurasi kompleks", "Ketergantungan pada node utama"]
        }
    }
    return data.get(nama.lower(), {"error": "Topologi tidak ditemukan"})

# ==========================================
# 3. LOGIKA SIMULASI ALIRAN DATA
# ==========================================
def alur_paket_data() -> list:
    """Urutan node dan status yang dilalui paket data."""
    return [
        {"node": "Client", "status": "Mengirim data ke Switch"},
        {"node": "Switch", "status": "Meneruskan paket ke Router"},
        {"node": "Router", "status": "Memilih jalur terbaik ke Server"},
        {"node": "Server", "status": "Menerima data dan mengirim balasan"}
    ]

# ==========================================
# BLOK EKSEKUSI (Jalankan manual di terminal)
# ==========================================
if __name__ == "__main__":
    print("=== 1. SIMULASI SPEED TEST ===")
    hasil = simulasi_speed_test()
    print(f"Download : {hasil['download_mbps']} Mbps")
    print(f"Upload   : {hasil['upload_mbps']} Mbps")
    print(f"Ping     : {hasil['ping_ms']} ms")
    print(f"Kategori : {hasil['kategori']}\n")

    print("=== 2. INFO TOPOLOGI STAR ===")
    topo = info_topologi("star")
    print(f"Deskripsi : {topo['deskripsi']}")
    print(f"Kelebihan : {', '.join(topo['kelebihan'])}")
    print(f"Kekurangan: {', '.join(topo['kekurangan'])}\n")

    print("=== 3. SIMULASI ALIRAN DATA ===")
    for i, langkah in enumerate(alur_paket_data(), 1):
        print(f"Tahap {i}: [{langkah['node']}] - {langkah['status']}")
