document.addEventListener('DOMContentLoaded', () => {
    // NAVIGASI
    const nav = document.getElementById('bottom-nav');
    const navBtns = document.querySelectorAll('.nav-btn');
    const indicator = document.getElementById('nav-indicator');
    const pages = document.querySelectorAll('.page');
    let currentPageIndex = 0;
    let isAnimating = false;

    function moveIndicator(btn) {
        if (!btn || !nav || !indicator) return;
        const navRect = nav.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        indicator.style.width = btnRect.width + 'px';
        indicator.style.left = (btnRect.left - navRect.left + nav.scrollLeft) + 'px';
    }

    setTimeout(() => { if(navBtns.length > 0) moveIndicator(navBtns[0]); }, 100);

    navBtns.forEach((btn, index) => {
        btn.addEventListener('mousedown', () => btn.classList.add('pressed'));
        btn.addEventListener('mouseup', () => btn.classList.remove('pressed'));
        btn.addEventListener('touchstart', () => btn.classList.add('pressed'), {passive: true});
        btn.addEventListener('touchend', () => setTimeout(() => btn.classList.remove('pressed'), 50), {passive: true});

        btn.addEventListener('click', () => {
            if (currentPageIndex === index || isAnimating) return; 
            isAnimating = true;
            const targetPage = btn.dataset.page;
            const nextPage = document.getElementById('page-' + targetPage);
            const currentPage = pages[currentPageIndex];
            const isMovingRight = index > currentPageIndex;

            moveIndicator(btn);
            currentPage.classList.remove('active');
            currentPage.classList.add(isMovingRight ? 'slide-out-left' : 'slide-out-right');

            nextPage.classList.add(isMovingRight ? 'slide-in-right' : 'slide-in-left');
            nextPage.offsetHeight; 
            nextPage.classList.remove('slide-in-right', 'slide-in-left');
            nextPage.classList.add('active');

            setTimeout(() => { currentPage.classList.remove('slide-out-left', 'slide-out-right'); isAnimating = false; }, 450);
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPageIndex = index;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // METEOR
    const btnMeteor = document.getElementById('meteor-btn');
    const modalConfirm = document.getElementById('meteor-confirm');
    const btnConfirm = document.getElementById('confirm-meteor');
    const modalTimer = document.getElementById('meteor-timer');
    const countdownEl = document.getElementById('countdown');
    const destroyScreen = document.getElementById('meteor-destroy');
    const body = document.body;

    btnMeteor.addEventListener('click', () => modalConfirm.classList.add('show'));
    btnConfirm.addEventListener('click', () => {
        modalConfirm.classList.remove('show');
        modalTimer.classList.add('show');
        let timeLeft = 10;
        countdownEl.innerText = timeLeft;
        body.classList.add('shake-slow');

        const interval = setInterval(() => {
            timeLeft--;
            countdownEl.innerText = timeLeft;
            if (timeLeft <= 3) { body.classList.remove('shake-fast', 'shake-slow'); body.classList.add('shake-extreme'); }
            else if (timeLeft <= 6) { body.classList.remove('shake-slow', 'shake-extreme'); body.classList.add('shake-fast'); }
            if (timeLeft <= 0) { clearInterval(interval); meteorImpact(); }
        }, 1000);
    });

    function meteorImpact() {
        modalTimer.classList.remove('show');
        body.classList.remove('shake-slow', 'shake-fast', 'shake-extreme');
        destroyScreen.classList.add('show');
    }

    // INIT
    setTimeout(() => { const intro = document.getElementById('intro'); if(intro) { intro.classList.add('hide'); setTimeout(() => intro.style.display = 'none', 800); } }, 2200);
});
