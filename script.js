// ==========================================
// 1. NAVIGASI & HALAMAN
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const navBtns = document.querySelectorAll('.nav-btn');
    const indicator = document.getElementById('nav-indicator');
    const pages = document.querySelectorAll('.page');
    let currentPageIndex = 0;

    // Fungsi geser kaca
    function moveIndicator(btn) {
        if (!btn || !indicator) return;
        const btnRect = btn.getBoundingClientRect();
        const navRect = btn.parentElement.getBoundingClientRect();
        indicator.style.width = btnRect.width + 'px';
        indicator.style.left = (btnRect.left - navRect.left) + 'px';
    }

    // Set posisi awal
    setTimeout(() => { if(navBtns.length > 0) moveIndicator(navBtns[0]); }, 100);

    navBtns.forEach((btn, index) => {
        // Efek tekan
        btn.addEventListener('mousedown', () => btn.classList.add('pressed'));
        btn.addEventListener('mouseup', () => btn.classList.remove('pressed'));
        btn.addEventListener('touchstart', () => btn.classList.add('pressed'), {passive: true});
        btn.addEventListener('touchend', () => setTimeout(() => btn.classList.remove('pressed'), 50), {passive: true});

        // Pindah halaman
        btn.addEventListener('click', () => {
            if (currentPageIndex === index) return; 
            
            const targetPage = document.getElementById('page-' + btn.dataset.page);
            const currentPage = pages[currentPageIndex];
            
            // Sembunyikan halaman lama
            currentPage.classList.remove('active');
            
            // Munculkan halaman baru (pakai setTimeout dikit biar animasi CSS-nya jalan)
            setTimeout(() => {
                targetPage.classList.add('active');
            }, 50);

            // Update Nav
            moveIndicator(btn);
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPageIndex = index;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // ==========================================
    // 2. FITUR METEOR
    // ==========================================
    const btnMeteor = document.getElementById('meteor-btn');
    const modalConfirm = document.getElementById('meteor-confirm');
    const btnConfirm = document.getElementById('confirm-meteor');
    const modalTimer = document.getElementById('meteor-timer');
    const countdownEl = document.getElementById('countdown');
    const destroyScreen = document.getElementById('meteor-destroy');
    const body = document.body;

    if(btnMeteor) {
        btnMeteor.addEventListener('click', () => {
            modalConfirm.classList.add('show');
        });
    }

    if(btnConfirm) {
        btnConfirm.addEventListener('click', () => {
            modalConfirm.classList.remove('show');
            modalTimer.classList.add('show');
            
            let timeLeft = 10;
            countdownEl.innerText = timeLeft;
            body.classList.add('shake-slow');

            const interval = setInterval(() => {
                timeLeft--;
                countdownEl.innerText = timeLeft;
                
                if (timeLeft <= 3) { 
                    body.classList.remove('shake-fast', 'shake-slow'); 
                    body.classList.add('shake-extreme'); 
                } else if (timeLeft <= 6) { 
                    body.classList.remove('shake-slow', 'shake-extreme'); 
                    body.classList.add('shake-fast'); 
                }
                
                if (timeLeft <= 0) { 
                    clearInterval(interval); 
                    modalTimer.classList.remove('show');
                    body.classList.remove('shake-slow', 'shake-fast', 'shake-extreme');
                    destroyScreen.classList.add('show');
                }
            }, 1000);
        });
    }

    // ==========================================
    // 3. INIT INTRO
    // ==========================================
    setTimeout(() => { 
        const intro = document.getElementById('intro'); 
        if(intro) { 
            intro.classList.add('hide'); 
            setTimeout(() => intro.style.display = 'none', 800); 
        } 
    }, 2000);
});
