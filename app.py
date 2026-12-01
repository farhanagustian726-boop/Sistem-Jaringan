"""
app.py — Dokumentasi Logika Simulasi
Website jalan 100% di browser tanpa file ini.
"""
import random

def simulasi_speed_test():
    download = round(random.uniform(15.0, 90.0), 1)
    upload = round(random.uniform(3.0, 33.0), 1)
    ping = random.randint(8, 53)
    kategori = "Lambat" if download < 25 else "Sedang" if download < 60 else "Cepat"
    return {"download": download, "upload": upload, "ping": ping, "kategori": kategori}

if __name__ == "__main__":
    print("Contoh Hasil Speed Test:", simulasi_speed_test())
