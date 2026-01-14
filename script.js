// --- 1. CONFIG & DATABASE ---
const elakTexts = ["Yakin?", "Masa sih?", "Salah pencet tuh", "Jangan gitu dong", "Coba pikir lagi", "Gak bisa nolak!", "Tombol ini rusak"];
const loadingTexts = ["Mengecek jadwal kosong...", "Memastikan dompet aman...", "Meminta izin alam semesta...", "Oke, berhasil!"];

// Data Rekomendasi (Sudah Update Western Hemat & Link Stabil)
const rekomendasiData = {
    'random': [
        { title: "Seafood Tumpah", desc: "Siap-siap kotor tangan, kepiting saos padang enak nih!", img: "https://i.giphy.com/media/l2R0aKwehJhgoTw6k/giphy.gif" },
        { title: "All You Can Eat", desc: "Kosongkan perut dari pagi, kita balas dendam!", img: "https://i.giphy.com/media/xT0xeMA62E1XIlup68/giphy.gif" }
    ],
    'western': [
        // Opsi Hemat Dompet
        { 
            title: "Chicken Steak", 
            desc: "Gaya elit, bayar irit. Yang penting makan pake pisau & garpu!", 
            img: "https://i.giphy.com/media/26FxsYeQvGcaMPlqU/giphy.gif" 
        },
        { 
            title: "Burger Paket Hemat", 
            desc: "Cari yang buy 1 get 1 biar makin cuan.", 
            img: "https://i.giphy.com/media/igbrVX8xX91cvx59cR/giphy.gif" 
        },
        { 
            title: "Pizza Ramean", 
            desc: "Patungan beli yang loyang gede, kenyang pol!", 
            img: "https://i.giphy.com/media/1108D2tVaUN3fa/giphy.gif" 
        }
    ],
    'lokal': [
        { title: "Sate Ayam/Kambing", desc: "Bumbu kacang + kecap + bawang merah. Juara dunia.", img: "https://i.giphy.com/media/l2Je2M4Nfrit0L4Kg/giphy.gif" },
        { title: "Nasi Goreng Gila", desc: "Makan malem-malem emang paling bener nasi goreng.", img: "https://i.giphy.com/media/Q81NcsY6YxK7nCAgNy/giphy.gif" },
        { title: "Soto Ayam", desc: "Kuah anget pake koya, mantap banget!", img: "https://i.giphy.com/media/3o7qDWp7hxndFl0h1K/giphy.gif" }
    ],
    'kopi': [
        { title: "Latte Art", desc: "Foto dulu sebelum diminum biar estetik.", img: "https://i.giphy.com/media/xT9IgG50Fb7Mi0prBC/giphy.gif" },
        { title: "Es Kopi Susu", desc: "Penyelamat ngantuk di siang bolong.", img: "https://i.giphy.com/media/3oKIP9iTS7ZeYO3UGE/giphy.gif" }
    ],
    'terserah': [
        { title: "Makan Angin?", desc: "Becanda. Yaudah aku yang tentuin tempatnya surprise ya!", img: "https://i.giphy.com/media/3o7TKSjRrfPHvzSHzr/giphy.gif" }
    ]
};

let pilihanTerakhir = ""; 

// --- 2. LOGIC TOMBOL NO (ELAK) ---
function elak(btn) {
    if (navigator.vibrate) navigator.vibrate(50); // Getar pendek
    const w = window.innerWidth - btn.offsetWidth - 50;
    const h = window.innerHeight - btn.offsetHeight - 50;
    btn.style.position = 'fixed';
    btn.style.left = Math.floor(Math.random() * w) + 'px';
    btn.style.top = Math.floor(Math.random() * h) + 'px';
    btn.innerText = elakTexts[Math.floor(Math.random() * elakTexts.length)];
}

// --- 3. FLOW AWAL (LOADING) ---
function mulaiProses() {
    if (navigator.vibrate) navigator.vibrate(100); // Getar pas klik Yes
    document.getElementById('page1').classList.add('hidden');
    document.getElementById('loadingPage').classList.remove('hidden');

    let i = 0;
    const interval = setInterval(() => {
        document.getElementById('loadingText').innerText = loadingTexts[i++];
        if (i >= loadingTexts.length) {
            clearInterval(interval);
            masukMenuUtama();
        }
    }, 800);
}

function masukMenuUtama() {
    document.getElementById('loadingPage').classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
    
    // Aktifkan Mode Romantis (Dark Mode)
    document.body.classList.add('romantic-mode'); 
    
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]); // Getar Panjang
    celebrate();
}

// --- 4. LOGIC PILIH KATEGORI & HASIL ---
function pilihKategori(kategori) {
    if (navigator.vibrate) navigator.vibrate(50);
    
    // Pilih rekomendasi acak
    const listSaran = rekomendasiData[kategori];
    const saran = listSaran[Math.floor(Math.random() * listSaran.length)];
    
    pilihanTerakhir = `${kategori.toUpperCase()} - ${saran.title}`;

    // Update Halaman 3 (Result)
    document.getElementById('resultImg').src = saran.img;
    document.getElementById('resultTitle').innerText = saran.title;
    document.getElementById('resultDesc').innerText = saran.desc;

    // Pindah Halaman
    document.getElementById('page2').classList.add('hidden');
    document.getElementById('page3').classList.remove('hidden');

    // Reset tombol WA biar hilang dulu
    const btnGroup = document.getElementById('finalBtnGroup');
    btnGroup.classList.add('hidden');
    btnGroup.style.opacity = '0';

    // Munculkan tombol WA setelah 2.5 detik
    setTimeout(() => {
        btnGroup.classList.remove('hidden');
        let op = 0;
        const fade = setInterval(() => {
            if (op >= 1) clearInterval(fade);
            btnGroup.style.opacity = op;
            op += 0.1;
        }, 50);
    }, 2500); 
}

function kembaliKeMenu() {
    document.getElementById('page3').classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
}

function lanjutKeWA() {
    const nomorWA = "6285837861215"; 
    const pesan = `Halo! Aku udah liat sarannya. Kayaknya seru nih: ${pilihanTerakhir}. Gas?`;
    window.open(`https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`, '_blank');
}

// --- 5. EFEK CONFETTI ---
function celebrate() {
    const duration = 3000;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const animEnd = Date.now() + duration;
    const interval = setInterval(() => {
        const timeLeft = animEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: 0.1, y: 0.6 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: 0.9, y: 0.6 } }));
    }, 250);
}