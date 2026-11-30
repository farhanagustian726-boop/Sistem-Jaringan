// Navigasi
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(n => n.classList.remove('active'));
        document.getElementById('page-' + btn.dataset.page).classList.add('active');
        btn.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Data Materi
const detailData = {
    pengertian: { title: 'Pengertian Sistem Jaringan', desc: 'Kumpulan komputer yang saling terhubung.', html: '<p>Sistem jaringan komputer adalah kumpulan dua atau lebih komputer yang saling terhubung...</p>' },
    jenis: { title: 'Jenis-Jenis Jaringan', desc: 'PAN, LAN, MAN, WAN, WLAN', html: '<ul><li><strong>PAN:</strong> Personal Area Network</li><li><strong>LAN:</strong> Local Area Network</li></ul>' },
    perangkat: { title: 'Perangkat Jaringan', desc: 'Router, Switch, Hub, dll.', html: '<ul><li><strong>Router:</strong> Mengarahkan paket data.</li></ul>' },
    caraKerja: { title: 'Cara Kerja Jaringan', desc: 'Client-Server & P2P', html: '<p>Client-Server dan Peer-to-Peer...</p>' },
    kelebihan: { title: 'Kelebihan & Kekurangan', desc: 'Pro dan kontra', html: '<p>Kelebihan: Berbagi file...</p>' }
};

function openDetail(key) {
    const data = detailData[key];
    if (!data) return;
    document.getElementById('detail-panel').innerHTML = `
        <button class="detail-close" onclick="closeDetail()">✕</button>
        <h2>${data.title}</h2>
        <div class="detail-sub">${data.desc}</div>
        ${data.html}
    `;
    document.getElementById('detail-overlay').classList.add('show');
}

function closeDetail() { document.getElementById('detail-overlay').classList.remove('show'); }

document.querySelectorAll('[data-detail]').forEach(el => {
    el.addEventListener('click', () => openDetail(el.dataset.detail));
});
document.getElementById('detail-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'detail-overlay') closeDetail();
});

// --- TOPOLOGI (FIXED SVG) ---
const topoData = {
    bus: {
        svg: `<svg viewBox="0 0 320 160">
            <line x1="20" y1="80" x2="300" y2="80" class="topo-link"/>
            <circle cx="60" cy="80" r="10" class="topo-node"/><circle cx="120" cy="80" r="10" class="topo-node"/>
            <circle cx="180" cy="80" r="10" class="topo-node"/><circle cx="240" cy="80" r="10" class="topo-node"/>
        </svg>`,
        desc: '<h4>Topologi Bus</h4><p>Menggunakan satu kabel utama (backbone).</p>'
    },
    star: {
        svg: `<svg viewBox="0 0 320 160">
            <circle cx="160" cy="80" r="14" class="topo-node center"/>
            <line x1="160" y1="80" x2="70" y2="40" class="topo-link"/><line x1="160" y1="80" x2="250" y2="40" class="topo-link"/>
            <line x1="160" y1="80" x2="70" y2="120" class="topo-link"/><line x1="160" y1="80" x2="250" y2="120" class="topo-link"/>
            <circle cx="70" cy="40" r="10" class="topo-node"/><circle cx="250" cy="40" r="10" class="topo-node"/>
            <circle cx="70" cy="120" r="10" class="topo-node"/><circle cx="250" cy="120" r="10" class="topo-node"/>
        </svg>`,
        desc: '<h4>Topologi Star</h4><p>Semua perangkat terhubung ke satu pusat (switch).</p>'
    },
    ring: {
        svg: `<svg viewBox="0 0 320 160">
            <circle cx="160" cy="80" r="50" fill="none" class="topo-link"/>
            <circle cx="160" cy="30" r="10" class="topo-node"/><circle cx="210" cy="80" r="10" class="topo-node"/>
            <circle cx="160" cy="130" r="10" class="topo-node"/><circle cx="110" cy="80" r="10" class="topo-node"/>
        </svg>`,
        desc: '<h4>Topologi Ring</h4><p>Membentuk lingkaran, data mengalir satu arah.</p>'
    },
    mesh: {
        svg: `<svg viewBox="0 0 320 160">
            <line x1="60" y1="40" x2="160" y2="20" class="topo-link"/><line x1="160" y1="20" x2="260" y2="40" class="topo-link"/>
            <line x1="60" y1="40" x2="60" y2="120" class="topo-link"/><line x1="260" y1="40" x2="260" y2="120" class="topo-link"/>
            <line x1="60" y1="120" x2="160" y2="140" class="topo-link"/><line x1="160" y1="140" x2="260" y2="120" class="topo-link"/>
            <line x1="60" y1="40" x2="260" y2="120" class="topo-link"/><line x1="260" y1="40" x2="60" y2="120" class="topo-link"/>
            <circle cx="60" cy="40" r="10" class="topo-node"/><circle cx="160" cy="20" r="10" class="topo-node"/>
            <circle cx="260" cy="40" r="10" class="topo-node"/><circle cx="60" cy="120" r="10" class="topo-node"/>
            <circle cx="160" cy="140" r="10" class="topo-node"/><circle cx="260" cy="120" r="10" class="topo-node"/>
        </svg>`,
        desc: '<h4>Topologi Mesh</h4><p>Semua perangkat terhubung satu sama lain.</p>'
    },
    tree: {
        svg: `<svg viewBox="0 0 320 160">
            <circle cx="160" cy="30" r="12" class="topo-node center"/>
            <line x1="160" y1="30" x2="80" y2="80" class="topo-link"/><line x1="160" y1="30" x2="240" y2="80" class="topo-link"/>
            <circle cx="80" cy="80" r="10" class="topo-node"/><circle cx="240" cy="80" r="10" class="topo-node"/>
            <line x1="80" y1="80" x2="40" y2="130" class="topo-link"/><line x1="80" y1="80" x2="120" y2="130" class="topo-link"/>
            <line x1="240" y1="80" x2="200" y2="130" class="topo-link"/><line x1="240" y1="80" x2="280" y2="130" class="topo-link"/>
            <circle cx="40" cy="130" r="8" class="topo-node"/><circle cx="120" cy="130" r="8" class="topo-node"/>
            <circle cx="200" cy="130" r="8" class="topo-node"/><circle cx="280" cy="130" r="8" class="topo-node"/>
        </svg>`,
        desc: '<h4>Topologi Tree</h4><p>Gabungan Bus dan Star, berbentuk pohon bercabang.</p>'
    }
};

function renderTopo(key) {
    const data = topoData[key];
    document.getElementById('topo-view').innerHTML = data.svg;
    document.getElementById('topo-info').innerHTML = data.desc;
}

document.querySelectorAll('.topo-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.topo-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderTopo(tab.dataset.topo);
    });
});

// --- SIMULASI BARU (PAKET BERWARNA & TERMINAL LOG) ---
let simRunning = false;
function runSim() {
    if (simRunning) return;
    simRunning = true;

    const btn = document.getElementById('btn-sim');
    const status = document.getElementById('sim-status');
    const logBox = document.getElementById('terminal-log');
    const packetContainer = document.getElementById('packet-container');
    const nodes = [
        document.getElementById('s-client'),
        document.getElementById('s-switch'),
        document.getElementById('s-router'),
        document.getElementById('s-server')
    ];
    
    btn.disabled = true;
    btn.textContent = 'Transmitting…';
    status.textContent = 'Transmitting data packets…';
    packetContainer.innerHTML = '';
    
    // Fungsi untuk nambah log
    function addLog(text, colorClass = 'text-cyan') {
        const div = document.createElement('div');
        div.className = `log-line ${colorClass}`;
        div.textContent = text;
        logBox.appendChild(div);
        logBox.scrollTop = logBox.scrollHeight;
    }

    addLog('> Initiating connection...', 'text-white');
    addLog('> Sending data packets...');

    // Warna protokol
    const colors = ['#00f0ff', '#d946ef', '#3b82f6', '#4ade80'];

    // Fungsi membuat paket
    function spawnPacket(startNode, endNode, color, delay) {
        setTimeout(() => {
            const rectStart = startNode.getBoundingClientRect();
            const rectEnd = endNode.getBoundingClientRect();
            const rectBox = document.getElementById('sim-box').getBoundingClientRect();
            
            // Posisi tengah node (relatif ke sim-box)
            const startX = rectStart.left - rectBox.left + (rectStart.width / 2);
            const startY = rectStart.top - rectBox.top + (rectStart.height / 2);
            const endX = rectEnd.left - rectBox.left + (rectEnd.width / 2);
            const endY = rectEnd.top - rectBox.top + (rectEnd.height / 2);

            const p = document.createElement('div');
            p.className = 'data-packet';
            p.style.backgroundColor = color;
            p.style.color = color;
            p.style.left = startX + 'px';
            p.style.top = startY + 'px';
            packetContainer.appendChild(p);

            // Animasi bergerak (pakai Web Animations API biar smooth)
            const anim = p.animate([
                { transform: `translate(-50%, -50%) scale(0)`, opacity: 0 },
                { transform: `translate(-50%, -50%) scale(1)`, opacity: 1, offset: 0.1 },
                { transform: `translate(calc(-50% + ${endX - startX}px), calc(-50% + ${endY - startY}px)) scale(0.5)`, opacity: 0 }
            ], {
                duration: 600,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                fill: 'forwards'
            });

            anim.onfinish = () => p.remove();

        }, delay);
    }

    // Urutan node
    const pos = [nodes[0], nodes[1], nodes[2], nodes[3]];
    let step = 0;

    function processStep() {
        if (step >= pos.length - 1) {
            // Selesai
            setTimeout(() => {
                nodes.forEach(n => n.classList.remove('active'));
                status.textContent = 'Data transmission complete.';
                addLog('> Transmission complete. Status: OK', 'text-green-400'); // Tambahkan text-green-400 di CSS jika belum
                btn.disabled = false;
                btn.textContent = 'Kirim Data';
                simRunning = false;
            }, 800);
            return;
        }

        // Aktifkan node
        nodes[step].classList.add('active');
        nodes[step+1].classList.add('active');
        
        // Spawn paket (bikin 3 paket sekaligus tiap tahap biar rame)
        for (let i = 0; i < 3; i++) {
            spawnPacket(pos[step], pos[step+1], colors[i], i * 100);
        }

        // Log
        if (step === 0) addLog(`[CLIENT] Sending packet to SWITCH...`, 'text-cyan');
        if (step === 1) addLog(`[SWITCH] Forwarding packet to ROUTER...`, 'text-magenta');
        if (step === 2) addLog(`[ROUTER] Routing packet to SERVER...`, 'text-blue-400');

        step++;
        setTimeout(processStep, 800); // jeda antar tahap
    }

    // Mulai animasi
    nodes.forEach(n => n.classList.remove('active'));
    setTimeout(processStep, 300);
        }

// --- SPEED TEST ---
let speedRunning = false;
function runSpeed() {
    if (speedRunning) return;
    speedRunning = true;
    const btn = document.getElementById('btn-speed');
    const verdict = document.getElementById('verdict');
    btn.disabled = true;
    btn.textContent = 'Mengukur…';
    verdict.className = 'verdict';
    verdict.textContent = 'Mengukur kecepatan…';

    const dl = +(15 + Math.random() * 75).toFixed(1);
    const ul = +(3 + Math.random() * 30).toFixed(1);
    const pg = Math.floor(8 + Math.random() * 45);

    const needle = document.getElementById('g-needle');
    const arc = document.getElementById('g-arc');
    const val = document.getElementById('g-val');
    const angle = Math.min(dl / 100, 1) * 180 - 90;
    needle.style.transform = `rotate(${angle}deg)`;
    arc.style.strokeDasharray = `${Math.min(dl / 100, 1) * 251} 251`;

    let cur = 0;
    const t0 = performance.now();
    function animateVal(now) {
        const t = Math.min((now - t0) / 1400, 1);
        cur = dl * t;
        val.innerHTML = cur.toFixed(1) + ' <small>Mbps</small>';
        if (t < 1) requestAnimationFrame(animateVal);
    }
    requestAnimationFrame(animateVal);

    setTimeout(() => {
        document.getElementById('m-dl').innerHTML = dl + '<small>Mbps</small>';
        document.getElementById('m-ul').innerHTML = ul + '<small>Mbps</small>';
        document.getElementById('m-ping').innerHTML = pg + '<small>ms</small>';
        verdict.className = 'verdict ' + (dl < 25 ? 'slow' : dl < 60 ? 'medium' : 'fast');
        verdict.textContent = `Hasil: ${dl < 25 ? 'Lambat' : dl < 60 ? 'Sedang' : 'Cepat'} — ${dl} Mbps / ${ul} Mbps / ${pg} ms`;
        btn.disabled = false;
        btn.textContent = 'Test Ulang';
        speedRunning = false;
    }, 1600);
}

// --- INIT ---
window.addEventListener('DOMContentLoaded', () => {
    renderTopo('bus');
    document.getElementById('btn-sim').addEventListener('click', runSim);
    document.getElementById('btn-speed').addEventListener('click', runSpeed);
    setTimeout(() => {
        const intro = document.getElementById('intro');
        intro.classList.add('hide');
        setTimeout(() => intro.style.display = 'none', 800);
    }, 2200);
});
