// =================================================================
// MAIN SYSTEM LOGIC (REFRACTORED)
// =================================================================

// 1. Preloader
window.addEventListener('load', function () {
    setTimeout(() => { document.getElementById('preloader').classList.add('loader-hide'); }, 600);
});

// 2. Typing Effect
const textElement = document.querySelector(".typing-text");
const fullText = "Evanescent | Gamer | Anime Enthusiast";
let i = 0;
function typeWriter() {
    if (i < fullText.length) {
        textElement.textContent += fullText.charAt(i);
        i++; setTimeout(typeWriter, 50);
    } else { textElement.style.borderRight = "none"; }
}
setTimeout(typeWriter, 800);

// =================================================================
// 3. BABYMONSTER 24-HOUR VIBE SYSTEM (Auto-Pilot)
// =================================================================

const audio = document.getElementById('audio-source');
const playerCard = document.getElementById('smart-player');
const trackTitleEl = document.getElementById('track-title');
const timeStatusEl = document.getElementById('time-status');
const playerIcon = document.getElementById('player-icon');
const eqBars = document.querySelectorAll('.bar');

// DATABASE: Mapping Waktu (Jam 0-23)
const vibeMap = [
    // 00 - 05: BILLIONAIRE
    {
        start: 0, end: 5, title: "BILLIONAIRE", file: "assets/music/billionaire.mp3",
        border: "#1A1A1A", glow: "rgba(255, 215, 0, 0.5)", effect: "effect-breathing", bars: "#FFD700"
    },

    // 05 - 07: WE GO UP
    {
        start: 5, end: 7, title: "WE GO UP", file: "assets/music/wegoup.mp3",
        border: "#E10600", glow: "rgba(225, 6, 0, 0.6)", effect: "effect-breathing", bars: "#E10600"
    },

    // 07 - 10: FOREVER
    {
        start: 7, end: 10, title: "FOREVER", file: "assets/music/forever.mp3",
        border: "#FF3B3B", glow: "rgba(0, 242, 254, 0.5)", effect: "effect-breathing", bars: "#00F2FE"
    },

    // 10 - 12: LIKE THAT
    {
        start: 10, end: 12, title: "LIKE THAT", file: "assets/music/likethat.mp3",
        border: "#8F00FF", glow: "rgba(0, 242, 254, 0.6)", effect: "effect-glitch", bars: "#8F00FF"
    },

    // 12 - 14: SUPA DUPA LUV
    {
        start: 12, end: 14, title: "SUPA DUPA LUV", file: "assets/music/supadupaluv.mp3",
        border: "#FF4ECD", glow: "rgba(255, 214, 243, 0.6)", effect: "effect-pulse", bars: "#FF4ECD"
    },

    // 14 - 16: HOT SAUCE
    {
        start: 14, end: 16, title: "HOT SAUCE", file: "assets/music/hotsauce.mp3",
        border: "#FF4500", glow: "rgba(255, 165, 0, 0.6)", effect: "effect-pulse", bars: "#FFA500"
    },

    // 16 - 18: DRIP
    {
        start: 16, end: 18, title: "DRIP", file: "assets/music/drip.mp3",
        border: "#C300FF", glow: "rgba(0, 149, 246, 0.6)", effect: "effect-breathing", bars: "#C300FF"
    },

    // 18 - 20: BATTER UP
    {
        start: 18, end: 20, title: "BATTER UP", file: "assets/music/batterup.mp3",
        border: "#E10600", glow: "rgba(255, 0, 51, 0.8)", effect: "effect-pulse", bars: "#E10600"
    },

    // 20 - 22: SHEESH
    {
        start: 20, end: 22, title: "SHEESH", file: "assets/music/sheesh.mp3",
        border: "#8B0000", glow: "rgba(255, 0, 0, 0.8)", effect: "effect-glitch", bars: "#FF0000"
    },

    // 22 - 24 (00): PSYCHO
    {
        start: 22, end: 24, title: "PSYCHO", file: "assets/music/psycho.mp3",
        border: "#5A0000", glow: "rgba(143, 0, 255, 0.5)", effect: "effect-breathing", bars: "#8F00FF"
    }
];

let currentVibe = null;

// =================================================================
// 4. SENTIENT STATUS LINE & PHILOSOPHY SYSTEM
// =================================================================

let isPhilosophyMode = false;
let philosophyTimeout;

const quotes = [
    "Precision beats chaos.",
    "Silence is the loudest flex.",
    "Code never lies, people do.",
    "Dream big, commit small.",
    "Simplicity is the ultimate sophistication.",
    "Stay hungry, stay foolish.",
    "Trust the process.",
    "Quality over quantity."
];

function updateHudStatus() {
    if (isPhilosophyMode) return; // Jangan ganggu kalau lagi nampilin quote

    const hour = new Date().getHours();
    const hudText = document.getElementById('hud-text');
    const hudDot = document.getElementById('hud-dot');

    let msg = "";
    let color = "";
    let glow = "";

    // LOGIKA STATUS SESUAI JAM (Sinkron sama Musik)
    if (hour >= 5 && hour < 11) {
        msg = "SYSTEM ONLINE. FOCUS MODE INITIALIZED.";
        color = "#00ff00"; // Hijau (Online)
        glow = "0 0 8px #00ff00";
    } else if (hour >= 11 && hour < 17) {
        msg = "PEAK PERFORMANCE. GRINDING IN PROGRESS.";
        color = "#00F2FE"; // Cyan (Productive)
        glow = "0 0 8px #00F2FE";
    } else if (hour >= 17 && hour < 19) {
        msg = "GOLDEN HOUR. RECHARGING_ENERGY...";
        color = "#ffca28"; // Kuning/Gold (Sunset)
        glow = "0 0 8px #ffca28";
    } else if (hour >= 19 && hour < 24) {
        msg = "NIGHT PROTOCOL ENGAGED. SILENCE IS GOLDEN.";
        color = "#ff0000"; // Merah (Gaming/Night)
        glow = "0 0 8px #ff0000";
    } else { // 00 - 05
        msg = "VOID STARING. YOU ARE NOT ALONE HERE.";
        color = "#8F00FF"; // Ungu (Misterius)
        glow = "0 0 8px #8F00FF";
    }

    // Update UI cuma kalau teks berubah (biar gak nge-flicker)
    if (hudText.innerText !== msg) {
        hudText.innerText = msg;
        hudDot.style.backgroundColor = color;
        hudDot.style.boxShadow = glow;
    }
}

let clickCount = 0;
let clickTimer;

// FUNGSI BARU: EASTER EGG LOGIC
function handleGamerClick() {
    clickCount++;

    // Reset counter kalau user kelamaan mikir (1 detik)
    if (clickCount === 1) {
        clickTimer = setTimeout(() => {
            clickCount = 0;
        }, 1000);
    }

    // Kalau sudah klik 2x atau lebih
    if (clickCount >= 2) {
        triggerPhilosophy(); // Panggil Quote
        clickCount = 0; // Reset count
        clearTimeout(clickTimer); // Hapus timer

        // Opsional: Kasih efek visual dikit ke kartu biar tau aktif
        const card = document.querySelector('.valorant-card');
        if (card) {
            card.style.transform = "scale(0.95)";
            setTimeout(() => card.style.transform = "scale(1)", 100);
        }
    }
}

function triggerPhilosophy() {
    const hudText = document.getElementById('hud-text');
    const hudDot = document.getElementById('hud-dot');

    // Ambil quote random
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    // Mode Quote Aktif
    isPhilosophyMode = true;
    hudText.innerText = `"${randomQuote}"`;

    // Dot jadi Putih (Netral) pas mode quote
    hudDot.style.backgroundColor = "#ffffff";
    hudDot.style.boxShadow = "0 0 8px #ffffff";

    // Reset balik ke Status Jam setelah 4 detik
    if (philosophyTimeout) clearTimeout(philosophyTimeout);
    philosophyTimeout = setTimeout(() => {
        isPhilosophyMode = false;
        updateHudStatus(); // Balikin teks jam
    }, 4000);
}

function checkTimeAndSetSong() {
    const hour = new Date().getHours();
    // Cari settingan yang pas sama jam sekarang
    const vibe = vibeMap.find(v => hour >= v.start && hour < v.end);

    if (vibe && vibe !== currentVibe) {
        console.log(`🕒 Time Shift Detected: ${hour}:00 -> Loading ${vibe.title}`);
        currentVibe = vibe;

        // Update Teks & File
        const separator = "   \u00A0\u00A0•\u00A0\u00A0   ";
        const baseTitle = vibe.title + " • BABYMONSTER";
        trackTitleEl.innerText = baseTitle + separator + baseTitle + separator;

        // Kalau lagu beda, ganti source (tapi jangan auto play biar sopan)
        if (!audio.src.includes(vibe.file)) {
            audio.src = vibe.file;
        }

        // Update Visual Variables (CSS Injection)
        playerCard.style.setProperty('--border-color', vibe.border);
        playerCard.style.setProperty('--glow-color', vibe.glow);

        // Reset Effect Class
        playerCard.classList.remove('effect-breathing', 'effect-pulse', 'effect-glitch');

        // Warna Default (Idle)
        playerIcon.style.color = "#1DB954";
        eqBars.forEach(bar => bar.style.background = "#888");
    }
}

// Fungsi Play/Pause (Toggle)
function toggleSmartPlayer() {
    if (audio.paused) {
        audio.play();
        playerCard.classList.add('is-playing');

        // Aktifkan Efek Visual Sesuai Jam
        if (currentVibe) {
            playerCard.classList.add(currentVibe.effect);
            playerIcon.style.color = currentVibe.bars; // Icon ikut warna tema
            eqBars.forEach(bar => bar.style.background = currentVibe.bars); // Equalizer ikut warna tema
        }
    } else {
        audio.pause();
        playerCard.classList.remove('is-playing');

        // Matikan Efek
        if (currentVibe) playerCard.classList.remove(currentVibe.effect);
        playerIcon.style.color = "#1DB954"; // Balik hijau spotify
        eqBars.forEach(bar => bar.style.background = "#888");
    }
}

// Cek waktu saat pertama kali load
checkTimeAndSetSong();
updateHudStatus();

// Cek waktu setiap 1 menit (biar kalau ganti jam, lagunya update otomatis)
setInterval(() => {
    checkTimeAndSetSong();
    updateHudStatus();
}, 60000);

// 4. NEXT-GEN TRAIL LOGIC (Desktop & Mobile)
function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'mouse-particle';
    document.body.appendChild(particle);

    particle.style.left = x + 'px';
    particle.style.top = y + 'px';

    // Animasi menghilang
    setTimeout(() => {
        particle.style.transform = 'scale(0)';
        particle.style.opacity = '0';
        setTimeout(() => { particle.remove(); }, 500);
    }, 50);
}

// Deteksi Gerakan Mouse (Desktop)
document.addEventListener('mousemove', function (e) {
    createParticle(e.clientX, e.clientY);
});

// Deteksi Geseran Jari (Mobile)
document.addEventListener('touchmove', function (e) {
    const touch = e.touches[0];
    createParticle(touch.clientX, touch.clientY);
}, { passive: true });

// 5. TAP RIPPLE LOGIC
const buttons = document.querySelectorAll('.link-btn, .spotify-card, .gamer-card');

buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        this.appendChild(ripple);

        const x = e.clientX - this.getBoundingClientRect().left;
        const y = e.clientY - this.getBoundingClientRect().top;

        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        setTimeout(() => { ripple.remove(); }, 600);
    });
});

