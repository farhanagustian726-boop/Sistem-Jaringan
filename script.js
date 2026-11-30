// ============================================
// LOGIKA WEB EDUKASI SISTEM JARINGAN (MURNI BROWSER)
// ============================================

const pageTitles = {
    home: 'Sistem Jaringan',
    materi: 'Materi Jaringan',
    topologi: 'Topologi Jaringan',
    simulasi: 'Simulasi Data',
    speed: 'Speed Test'
};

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

// DATA MATERI (Langsung di JS)
const detailData = {
    pengertian: { title: 'Pengertian Sistem Jaringan', desc: 'Kumpulan komputer yang saling terhubung...', html: '<p>Jaringan komputer adalah...</p>' },
    jenis: { title: 'Jenis-Jenis Jaringan', desc: 'PAN, LAN, MAN, WAN, WLAN', html: '<p>PAN, LAN, MAN, WAN, WLAN...</p>' },
    perangkat: { title: 'Perangkat Jaringan', desc: 'Router, Switch, Hub, Modem...', html: '<p>Penjelasan perangkat...</p>' },
    caraKerja: { title: 'Cara Kerja Jaringan', desc: 'Client-Server & P2P', html: '<p>Penjelasan cara kerja...</p>' },
    kelebihan: { title: 'Kelebihan & Kekurangan', desc: 'Pro dan kontra', html: '<p>Penjelasan kelebihan...</p>' }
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
    document.body.style.overflow = 'hidden';
}

function closeDetail() {
    document.getElementById('detail-overlay').classList.remove('show');
    document.body.style.overflow = '';
}

document.querySelectorAll('[data-detail]').forEach(el => {
    el.addEventListener('click', () => openDetail(el.dataset.detail));
});
document.getElementById('detail-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'detail-overlay') closeDetail();
});

// LOGIKA TOPOLOGI
const topoData = {
    bus: { svg: `<svg viewBox="0 0 320 180"><line x1="20" y1="90" x2="300" y2="90" class="topo-link" stroke-width="3"/><circle cx="60" cy="90" r="9" class="topo-node"/><circle cx="120" cy="90" r="9" class="topo-node"/><circle cx="180" cy="90" r="9" class="topo-node"/><circle cx="240" cy="90" r="9" class="topo-node"/></svg>`, desc: '<p><strong>Topologi Bus</strong>...</p>' },
    star: { svg: `<svg viewBox="0 0 320 180"><circle cx="160" cy="90" r="12" class="topo-node"/><line x1="160" y1="90" x2="60" y2="40" class="topo-link"/>...</svg>`, desc: '<p><strong>Topologi Star</strong>...</p>' },
    // (Lo bisa tambahin topologi ring, mesh, tree di sini)
};

function renderTopo(key) {
    const data = topoData[key];
    if(!data) return;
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

// SIMULASI (MURNI JS)
let simRunning = false;
function runSim() {
    if (simRunning) return;
    simRunning = true;
    const status = document.getElementById('sim-status');
    const packet = document.getElementById('sim-packet');
    const btn = document.getElementById('btn-sim');
    btn.disabled = true;
    btn.textContent = 'Mengirim…';

    const nodes = [
        { el: document.getElementById('s-client'), msg: 'Client mengirim data…' },
        { el: document.getElementById('s-switch'), msg: 'Switch meneruskan paket…' },
        { el: document.getElementById('s-router'), msg: 'Router memilih jalur…' },
        { el: document.getElementById('s-server'), msg: 'Server menerima data. Selesai!' }
    ];
    const pos = [10, 35, 60, 82];
    let step = 0;

    function animateTo(next, cb) {
        const start = pos[step];
        const end = pos[next];
        const t0 = performance.now();
        packet.style.display = 'block';
        packet.style.left = start + '%';
        function frame(now) {
            const t = Math.min((now - t0) / 700, 1);
            packet.style.left = (start + (end - start) * t) + '%';
            if (t < 1) requestAnimationFrame(frame); else cb();
        }
        requestAnimationFrame(frame);
    }

    function processStep() {
        if (step >= nodes.length) {
            setTimeout(() => {
                nodes.forEach(n => n.el.classList.remove('active'));
                packet.style.display = 'none';
                status.textContent = 'Siap mengirim data…';
                btn.disabled = false;
                btn.textContent = 'Kirim Data';
                simRunning = false;
            }, 600);
            return;
        }
        nodes[step].el.classList.add('active');
        status.textContent = nodes[step].msg;
        if (step < nodes.length - 1) {
            animateTo(step + 1, () => {
                nodes[step].el.classList.remove('active');
                step++;
                processStep();
            });
        } else {
            step++;
            processStep();
        }
    }

    nodes.forEach(n => n.el.classList.remove('active'));
    step = 0;
    setTimeout(processStep, 300);
}

// SPEED TEST (MURNI JS)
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
    ['m-dl', 'm-ul', 'm-ping'].forEach(id => document.getElementById(id).textContent = '—');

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

// INIT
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
