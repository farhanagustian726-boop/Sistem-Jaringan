// NAVIGASI
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const target = item.dataset.page;
        pages.forEach(p => p.classList.remove('active'));
        navItems.forEach(n => n.classList.remove('active'));
        document.getElementById('page-' + target).classList.add('active');
        item.classList.add('active');
    });
});

// SPEED TEST SIMULASI
function runSpeedTest(btn) {
    btn.innerText = 'Mengukur...';
    btn.disabled = true;
    
    const valEl = document.getElementById('speed-value');
    const dlEl = document.getElementById('val-dl');
    const ulEl = document.getElementById('val-ul');
    const pingEl = document.getElementById('val-ping');
    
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

// FITUR GANTI TEMA
const themes = ['nebula', 'ocean', 'sunset', 'forest'];
let currentThemeIndex = 0;
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', () => {
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    const newTheme = themes[currentThemeIndex];
    document.documentElement.setAttribute('data-theme', newTheme);
});
