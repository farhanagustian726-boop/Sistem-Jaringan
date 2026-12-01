// ==========================================
// 1. NAVIGASI
// ==========================================
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        const target = item.dataset.page;
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        document.getElementById('page-' + target).classList.add('active');
        item.classList.add('active');
    });
});

// ==========================================
// 2. DETAIL MATERI
// ==========================================
const materiData = {
    pengertian: { title: 'Pengertian Jaringan', body: 'Sistem jaringan komputer adalah kumpulan dua atau lebih komputer yang saling terhubung, baik melalui kabel maupun nirkabel, sehingga dapat bertukar data, berbagi perangkat keras, dan berkomunikasi satu sama lain.' },
    jenis: { title: 'Jenis-Jenis Jaringan', body: 'PAN: Jangkauan sangat kecil (10m). LAN: Area kecil seperti sekolah. MAN: Satu kota. WAN: Antar negara/benua. WLAN: LAN tanpa kabel (WiFi).' },
    perangkat: { title: 'Perangkat Jaringan', body: 'Router: Mengarahkan data. Switch: Menghubungkan perangkat dalam satu LAN. Hub: Meneruskan data ke semua port. Modem: Mengubah sinyal digital ke analog.' },
    caraKerja: { title: 'Cara Kerja Jaringan', body: 'Client-Server: Satu komputer menyediakan layanan, komputer lain meminta. Peer-to-Peer: Semua komputer setara, bisa jadi client sekaligus server.' }
};

function showDetail(key) {
    const data = materiData[key];
    if(!data) return;
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-body').innerText = data.body;
    document.getElementById('modal-detail').classList.add('show');
}
function closeDetail() {
    document.getElementById('modal-detail').classList.remove('show');
}
// Klik luar modal buat nutup
document.getElementById('modal-detail').addEventListener('click', (e) => {
    if(e.target.id === 'modal-detail') closeDetail();
});

// ==========================================
// 3. TOPOLOGI
// ==========================================
const topoData = {
    bus: { svg: `<svg viewBox="0 0 200 100"><line x1="20" y1="50" x2="180" y2="50" stroke="#fff" stroke-width="2"/><circle cx="50" cy="50" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="100" cy="50" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="150" cy="50" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/></svg>`, desc: 'Topologi Bus menggunakan satu kabel utama (backbone). Kelebihan: Hemat kabel. Kekurangan: Satu kabel putus, jaringan mati.' },
    star: { svg: `<svg viewBox="0 0 200 100"><circle cx="100" cy="50" r="8" fill="#fff"/><line x1="100" y1="50" x2="50" y2="20" stroke="#fff" stroke-width="1.5"/><line x1="100" y1="50" x2="150" y2="20" stroke="#fff" stroke-width="1.5"/><line x1="100" y1="50" x2="50" y2="80" stroke="#fff" stroke-width="1.5"/><line x1="100" y1="50" x2="150" y2="80" stroke="#fff" stroke-width="1.5"/><circle cx="50" cy="20" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="150" cy="20" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="50" cy="80" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="150" cy="80" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/></svg>`, desc: 'Topologi Star terhubung ke satu pusat (switch). Kelebihan: Mudah dikelola. Kekurangan: Jika pusat mati, semua mati.' },
    ring: { svg: `<svg viewBox="0 0 200 100"><circle cx="100" cy="50" r="40" fill="none" stroke="#fff" stroke-width="2"/><circle cx="100" cy="10" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="140" cy="50" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="100" cy="90" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="60" cy="50" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/></svg>`, desc: 'Topologi Ring membentuk lingkaran. Kelebihan: Tidak ada tabrakan data. Kekurangan: Satu node rusak bisa ganggu ring.' },
    mesh: { svg: `<svg viewBox="0 0 200 100"><line x1="50" y1="20" x2="150" y2="20" stroke="#fff" stroke-width="1.5"/><line x1="50" y1="80" x2="150" y2="80" stroke="#fff" stroke-width="1.5"/><line x1="50" y1="20" x2="50" y2="80" stroke="#fff" stroke-width="1.5"/><line x1="150" y1="20" x2="150" y2="80" stroke="#fff" stroke-width="1.5"/><line x1="50" y1="20" x2="150" y2="80" stroke="#fff" stroke-width="1.5"/><line x1="150" y1="20" x2="50" y2="80" stroke="#fff" stroke-width="1.5"/><circle cx="50" cy="20" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="150" cy="20" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="50" cy="80" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/><circle cx="150" cy="80" r="6" fill="#18181b" stroke="#fff" stroke-width="2"/></svg>`, desc: 'Topologi Mesh saling terhubung ke semua. Kelebihan: Sangat andal. Kekurangan: Butuh banyak kabel.' }
};

function changeTopo(btn, key) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const data = topoData[key];
    document.getElementById('topo-content').innerHTML = data.svg;
    document.getElementById('topo-desc').innerText = data.desc;
}
// Init topologi pertama
document.addEventListener('DOMContentLoaded', () => {
    const firstTab = document.querySelector('.tab-btn');
    if(firstTab) changeTopo(firstTab, 'bus');
});

// ==========================================
// 4. SIMULASI DATA
// ==========================================
let isSimRunning = false;
function runSimulasi() {
    if(isSimRunning) return;
    isSimRunning = true;
    const btn = document.getElementById('btn-sim');
    const status = document.getElementById('sim-status');
    const nodes = ['node-client', 'node-switch', 'node-router', 'node-server'];
    const labels = ['Client', 'Switch', 'Router', 'Server'];
    
    btn.disabled = true;
    btn.innerText = 'Mengirim...';

    nodes.forEach(n => document.getElementById(n).classList.remove('active'));
    let step = 0;

    function nextStep() {
        if(step > 0) document.getElementById(nodes[step-1]).classList.remove('active');
        
        if(step < nodes.length) {
            document.getElementById(nodes[step]).classList.add('active');
            status.innerText = `Data melewati ${labels[step]}...`;
            step++;
            setTimeout(nextStep, 800);
        } else {
            status.innerText = 'Data berhasil diterima Server!';
            setTimeout(() => {
                status.innerText = 'Siap mengirim data...';
                btn.disabled = false;
                btn.innerText = 'Kirim Data';
                isSimRunning = false;
            }, 1500);
        }
    }
    nextStep();
}

// ==========================================
// 5. SPEED TEST
// ==========================================
function runSpeedTest() {
    const btn = document.getElementById('btn-speed');
    btn.innerText = 'Mengukur...';
    btn.disabled = true;
    
    const valEl = document.getElementById('speed-val');
    const dlEl = document.getElementById('m-dl');
    const ulEl = document.getElementById('m-ul');
    const pingEl = document.getElementById('m-ping');
    
    valEl.innerText = '...';
    dlEl.innerText = '...';
    ulEl.innerText = '...';
    pingEl.innerText = '...';

    setTimeout(() => {
        const dl = (Math.random() * 50 + 10).toFixed(1);
        const ul = (Math.random() * 20 + 5).toFixed(1);
        const ping = Math.floor(Math.random() * 40 + 10);

        valEl.innerText = dl;
        dlEl.innerText = dl + ' Mbps';
        ulEl.innerText = ul + ' Mbps';
        pingEl.innerText = ping + ' ms';
        
        btn.innerText = 'Test Ulang';
        btn.disabled = false;
    }, 1500);
        }
