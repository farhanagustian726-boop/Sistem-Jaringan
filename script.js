// ============================================
// LOGIKA WEB EDUKASI SISTEM JARINGAN (BACKEND)
// ============================================

const API_URL = "http://localhost:8000"; // Ganti pakai IP Termux kalau di HP

const pageTitles = {
    home: 'Sistem Jaringan',
    materi: 'Materi Jaringan',
    topologi: 'Topologi Jaringan',
    simulasi: 'Simulasi Data',
    speed: 'Speed Test'
};

// Navigasi antar halaman
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(n => n.classList.remove('active'));
        document.getElementById('page-' + btn.dataset.page).classList.add('active');
        btn.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Buka detail materi (Ambil dari Python)
async function openDetail(key) {
    try {
        const res = await fetch(`${API_URL}/api/materi`);
        const data = await res.json();
        const materi = data[key];
        if (!materi) return;

        document.getElementById('detail-panel').innerHTML = `
            <button class="detail-close" onclick="closeDetail()">✕</button>
            <h2>${materi.title}</h2>
            <div class="detail-sub">${materi.desc}</div>
            ${materi.html}
        `;
        document.getElementById('detail-overlay').classList.add('show');
        document.body.style.overflow = 'hidden';
    } catch (e) {
        alert("Gagal terhubung ke Python. Pastikan server app.py berjalan.");
    }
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

// Simulasi via Python
let simRunning = false;
async function runSim() {
    if (simRunning) return;
    simRunning = true;
    const btn = document.getElementById('btn-sim');
    btn.disabled = true;
    btn.textContent = 'Meminta server...';

    try {
        const res = await fetch(`${API_URL}/api/simulasi`);
        const data = await res.json();
        if (data.status === "started") {
            // Jalankan animasi visual di JS
            animateSimulasi();
        } else {
            alert("Simulasi sedang berjalan, tunggu sebentar.");
            btn.disabled = false;
            btn.textContent = 'Kirim Data';
            simRunning = false;
        }
    } catch (e) {
        alert("Gagal terhubung ke Python.");
        btn.disabled = false;
        btn.textContent = 'Kirim Data';
        simRunning = false;
    }
}

function animateSimulasi() {
    const status = document.getElementById('sim-status');
    const packet = document.getElementById('sim-packet');
    const btn = document.getElementById('btn-sim');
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
            if (t < 1) requestAnimationFrame(frame);
            else cb();
        }
        requestAnimationFrame(frame);
    }

    function processStep() {
        if (step >= nodes.length) {
            setTimeout(async () => {
                nodes.forEach(n => n.el.classList.remove('active'));
                packet.style.display = 'none';
                status.textContent = 'Siap mengirim data…';
                btn.disabled = false;
                btn.textContent = 'Kirim Data';
                simRunning = false;
                await fetch(`${API_URL}/api/reset`); // Reset status di Python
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

// Speed Test via Python
async function runSpeed() {
    const btn = document.getElementById('btn-speed');
    btn.disabled = true;
    btn.textContent = 'Mengukur…';
    const verdict = document.getElementById('verdict');
    verdict.className = 'verdict';
    verdict.textContent = 'Mengukur kecepatan jaringan…';
    ['m-dl', 'm-ul', 'm-ping'].forEach(id => document.getElementById(id).textContent = '—');

    try {
        const res = await fetch(`${API_URL}/api/speedtest`);
        const data = await res.json();

        const dl = data.download, ul = data.upload, pg = data.ping;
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
            verdict.textContent = `Hasil: ${data.kategori} — ${dl} Mbps / ${ul} Mbps / ${pg} ms`;
            btn.disabled = false;
            btn.textContent = 'Test Ulang';
        }, 1600);
    } catch (e) {
        alert("Gagal terhubung ke Python.");
        btn.disabled = false;
        btn.textContent = 'Mulai Test';
    }
}

// Intro Fade Out
window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btn-sim').addEventListener('click', runSim);
    document.getElementById('btn-speed').addEventListener('click', runSpeed);
    setTimeout(() => {
        const intro = document.getElementById('intro');
        intro.classList.add('hide');
        setTimeout(() => intro.style.display = 'none', 800);
    }, 2200);
});
