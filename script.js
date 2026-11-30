// Konfigurasi Koneksi ke Database JSONBin (Tetap pakai punya lo)
const JSONBIN_KEY = "$2b$10$MASUKIN_MASTER_KEY_JSONBIN_LO"; // <--- GANTI INI
const JSONBIN_BIN_ID = "6aeeaf6cac6210605a746573"; 
const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`;

const pageTitles = { home: 'Belajar Jaringan', cari: 'Cari Materi', pustaka: 'Pustaka Belajar', kamu: 'Profil Kamu' };

// Navigasi Bawah
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(n => n.classList.remove('active'));
        document.getElementById('page-' + btn.dataset.page).classList.add('active');
        btn.classList.add('active');
        document.getElementById('page-title').textContent = pageTitles[btn.dataset.page] || 'Belajar Jaringan';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Sapaan Otomatis
(function setGreeting() {
    const h = new Date().getHours();
    let greet = 'Selamat malam';
    if (h >= 5 && h < 11) greet = 'Selamat pagi';
    else if (h >= 11 && h < 15) greet = 'Selamat siang';
    else if (h >= 15 && h < 18) greet = 'Selamat sore';
    document.getElementById('greet').textContent = greet;
})();

// Data Detail Materi (Sama seperti sebelumnya)
const detailData = {
    lan: { title: 'LAN', sub: 'Local Area Network', html: '<p>Jaringan area lokal mencakup area kecil seperti sekolah atau kantor.</p>' },
    man: { title: 'MAN', sub: 'Metropolitan Area Network', html: '<p>Jaringan area kota, menghubungkan beberapa LAN.</p>' },
    wan: { title: 'WAN', sub: 'Wide Area Network', html: '<p>Jaringan area luas, contohnya internet.</p>' },
    router: { title: 'Router', sub: 'Pengarah paket', html: '<p>Mengarahkan paket data antar jaringan.</p>' },
    switch: { title: 'Switch', sub: 'Penghubung LAN', html: '<p>Menghubungkan perangkat dalam satu LAN.</p>' },
    topologi: { title: 'Topologi', sub: 'Bentuk jaringan', html: '<p>Bentuk susunan perangkat dalam jaringan.</p>' },
    simulasi: { title: 'Simulasi', sub: 'Aliran Data', html: '<p>Client -> Switch -> Router -> Server</p>' }
};

function openDetail(key) {
    const data = detailData[key] || { title: 'Materi', sub: '', html: '<p>Penjelasan materi.</p>' };
    document.getElementById('detail-panel').innerHTML = `
        <button class="detail-close" onclick="closeDetail()">✕</button>
        <h2>${data.title}</h2>
        <div class="detail-sub">${data.sub}</div>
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

// Mini Player
let miniPlaying = false;
document.getElementById('mini-play').addEventListener('click', function(e) {
    e.stopPropagation();
    miniPlaying = !miniPlaying;
    if (miniPlaying) {
        this.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
    } else {
        this.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
    }
});

document.getElementById('mini-player').addEventListener('click', (e) => {
    if (e.target.closest('.mini-btn')) return;
    openDetail('lan');
});

// Intro Fade Out
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const intro = document.getElementById('intro');
        intro.classList.add('hide');
        setTimeout(() => intro.style.display = 'none', 800);
    }, 2200);
});
