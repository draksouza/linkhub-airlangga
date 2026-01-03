# DevLog: LinkHub & MyWatchlist Archive
**Developer:** Airlangga Anugrah
**Tech Stack:** HTML, CSS, JS (Vanilla)
**Location:** Local (E: > LinkHub-Airlangga) & Vercel

---

## 🚀 UPCOMING PLANS (To-Do List)
- [ ] **Valorant Card:** Bikin efek 3D Flip (Depan: Rank, Belakang: Quote/Skin).
- [ ] **Gacha Watchlist:** Fitur "Random Pick" buat milih tontonan kalau bosan.

---

## 📜 HISTORY & UPDATES
### [v0.1.3] - Responsivity & Gacha Interactive
**Added: Cinematic Gacha System**
- Menambahkan Floating Action Button (FAB) dengan custom modal glassmorphism di mywatchlist.html.
- Menambahkan logika animasi slot-machine (shuffling) pada pemilihan random anime/drakor/movie.
**Changed: UI/UX & Responsive Overhaul**
- Refactoring struktur folder aset (assets/images & assets/music).
- Implementasi Fluid Typography (clamp) dan responsive layout pada Gamer Card.
- Penyesuaian posisi FAB agar tidak tumpang tindih di mode mobile.
- Custom Scrollbar: Minimalist di Home, Neon Glow di Watchlist.
**Infrastructure: AI Integration**
- Setup `.antigravityrules` untuk standarisasi pengembangan via AI Google Antigravity.

### [v0.1.2] - The "Architect" Refactor
**Focus: Codebase Structure & Professional Standards**
- **Architecture:** Memisahkan seluruh logika Javascript (Musik, Jam, Easter Egg, dll) dari `index.html` ke file terpisah `main.js`.
- **Optimization:** Meningkatkan keterbacaan kode (Code Readability) dan efisiensi caching browser.
- **Maintenance:** Struktur proyek sekarang mengikuti standar *Separation of Concerns* (HTML untuk Struktur, JS untuk Logika).

### [v0.1.1] - The "Sentient" Update
**Focus: Hidden Interactions & Layout Stability**
- **Feature (Sentient Status Line):** Menambahkan HUD Status Bar di bawah bio yang menampilkan pesan & warna status sesuai jam (Context-Aware).
- **Interaction (Easter Egg):** Menambahkan fitur rahasia "Double Click" pada Gamer Card (Valorant) untuk memunculkan Philosophy Quotes di status bar.
- **UX (Untouchable Mode):** Mendesain ulang status bar menjadi non-interaktif (statis) agar terlihat seperti sistem display murni.
- **Fix (Layout Stability):** Mengaktifkan `CSS Containment` & `Hardware Acceleration` pada teks Nama/Bio untuk mencegah efek getar (jitter) saat glitch effect berjalan.

### [v0.1.0] - The "Living" Soundtrack Update
**Focus: User Experience & Smart Logic**
- **Feature (24H Vibe System):** Musik, Warna Player, dan Tema otomatis berubah sesuai jam pengunjung (Pagi/Siang/Malam).
- **UI (Chrono-Capsule):** Menjadikan desain kapsul minimalis dengan sentuhan *Smart Color Transition* (berubah warna halus).
- **Fix (Equalizer):** Memperbaiki animasi bar menjadi "Real Wave" (Phased Motion) menggunakan teknik *Negative Delay* & *Reverse Direction* (Kiri ke Kanan).
- **Fix (Marquee):** Memperbaiki *looping* teks judul lagu agar berjalan mulus tanpa jeda kasar (Seamless Infinite Loop).
- **Architecture:** Menambahkan transisi warna pada CSS agar perubahan tema jam tidak kaku.

### [v0.0.9] - Current State (Architecture Update)
**Focus: Data Management & Code Clean Up**
- **System (Watchlist):** Migrasi data film/anime dari `mywatchlist.html` ke file terpisah `database.js` (Data Separation).
- **Fix (Watchlist):** Memperbaiki error "Nested Script Tags" agar file database terbaca sempurna.
- **Maintenance:** Project siap untuk kolaborasi AI (ChatGPT-5.2/Gemini 3 Pro) dengan struktur data yang aman.

### [v0.0.8] - Polishing & Glitch Era
- **Index.html:** Update fitur **CYBERPUNK GLITCH ON HEADER** (Efek teks rusak estetik).
- **MyWatchlist:** Update **Cinematic Preloader** & Fix simbol search box.

### [v0.0.7] - Aesthetic & Visual Identity
- **Index.html:** Update **Silhouette Peek Background** (Gambar Agent Chamber samar di pojok).
- **MyWatchlist:** Update **Neon Bar** (Progress bar atas), **Search Counter**, dan **Visual Identity Category Accents** (Warna beda tiap kategori).

### [v0.0.6] - Interactive & Dynamic Experience
- **Index.html:** Update **Mouse Trail Particles** (Efek butiran ngikutin kursor).
- **MyWatchlist:** Update **Fix Judul**, **Hover Scroll Bar**, dan **Dynamic Background** (Background berubah pas hover poster).

### [v0.0.5] - Effects & Sorting Logic
- **Index.html:** Update **Kilatan Cahaya Button** (Efek shimmer/kilap saat tombol muncul).
- **MyWatchlist:** Update **Fix Sorting Pintar** + Input **Data Anime Lengkap** (serta list AIB).

### [v0.0.4] - Gamer Identity
- **Index.html:** Update **Banner Gamer ID** (Kartu status Valorant).
- **MyWatchlist:** (Data Entry Phase: anime lengkap & list AIB).

### [v0.0.3] - Bug Fixes
- **Index.html:** Fix Bug & Scroll Bar customization.
- **MyWatchlist:** (Development phase: Asisten pertama sebelum error update filter).

### [v0.0.2] - The Major UI Overhaul
- **Index.html:** Update besar-besaran meliputi:
  - Preloader
  - Typing Bio (Efek ngetik)
  - Glassmorphism UI
  - Background Particles
  - Spotify Widget
  - Breathing Profile (Foto profil bernafas)
  - Brand Identity Hover Effect.

### [v0.0.1] - Initial Commit
- **System:** Inisiasi project dasar (Hello World phase).