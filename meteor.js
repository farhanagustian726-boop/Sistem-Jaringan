// ============================================
// FITUR METEOR JATUH
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const btnMeteor = document.getElementById('meteor-btn');
    const modalConfirm = document.getElementById('meteor-confirm');
    const btnConfirm = document.getElementById('confirm-meteor');
    const modalTimer = document.getElementById('meteor-timer');
    const countdownEl = document.getElementById('countdown');
    const countdownText = document.getElementById('countdown-text');
    const destroyScreen = document.getElementById('meteor-destroy');
    const body = document.body;

    let countdownInterval;

    // 1. Buka Pop-up Konfirmasi
    btnMeteor.addEventListener('click', () => {
        modalConfirm.classList.add('show');
    });

    // 2. Proses Panggil Meteor
    btnConfirm.addEventListener('click', () => {
        modalConfirm.classList.remove('show');
        modalTimer.classList.add('show');
        
        let timeLeft = 10;
        countdownEl.innerText = timeLeft;
        countdownText.innerText = timeLeft;

        // Getaran awal (pelan)
        body.classList.add('shake-slow');

        countdownInterval = setInterval(() => {
            timeLeft--;
            countdownEl.innerText = timeLeft;
            countdownText.innerText = timeLeft;

            // Ganti tingkat getaran sesuai sisa waktu
            if (timeLeft <= 3) {
                body.classList.remove('shake-fast', 'shake-slow');
                body.classList.add('shake-extreme');
            } else if (timeLeft <= 6) {
                body.classList.remove('shake-slow', 'shake-extreme');
                body.classList.add('shake-fast');
            }

            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                meteorImpact();
            }
        }, 1000);
    });

    // 3. Efek Meteor Jatuh
    function meteorImpact() {
        // Sembunyikan pop-up timer
        modalTimer.classList.remove('show');
        
        // Hentikan getaran
        body.classList.remove('shake-slow', 'shake-fast', 'shake-extreme');

        // Tampilkan layar hancur
        destroyScreen.classList.add('show');
        
        // Bunyi ledakan (opsional, pakai AudioContext biar gak perlu file)
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(100, audioCtx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.5);
            gainNode.gain.setValueAtTime(1, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.5);
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 1.5);
        } catch (e) {
            console.log("Audio tidak didukung browser ini.");
        }

        // Munculkan tombol refresh setelah 5 detik (sudah diatur di CSS animation-delay: 5s)
    }
});
