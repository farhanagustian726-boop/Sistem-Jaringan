import random

def simulasi_speed_test():
    download = round(random.uniform(15.0, 90.0), 1)
    upload = round(random.uniform(3.0, 33.0), 1)
    ping = random.randint(8, 53)
    kategori = "Lambat" if download < 25 else "Sedang" if download < 60 else "Cepat"
    return {"download": download, "upload": upload, "ping": ping, "kategori": kategori}

def info_topologi(nama):
    data = {
        "bus": {"desc": "Satu kabel utama", "plus": "Hemat kabel", "minus": "Rentan putus"},
        "star": {"desc": "Pusat switch", "plus": "Mudah kelola", "minus": "Pusat mati = mati semua"},
        "ring": {"desc": "Melingkar", "plus": "Tanpa tabrakan", "minus": "Lambat jika banyak"},
        "mesh": {"desc": "Saling terhubung", "plus": "Sangat andal", "minus": "Banyak kabel"}
    }
    return data.get(nama.lower(), {})

def alur_paket():
    return ["Client", "Switch", "Router", "Server"]

if __name__ == "__main__":
    print("=== Simulasi Speed Test ===")
    for k, v in simulasi_speed_test().items():
        print(f"  {k}: {v}")
        
    print("\n=== Info Topologi Star ===")
    topo = info_topologi("star")
    for k, v in topo.items():
        print(f"  {k}: {v}")
        
    print("\n=== Alur Paket Data ===")
    print(" -> ".join(alur_paket()))
