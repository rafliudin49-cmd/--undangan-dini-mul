
"use strict";

/* =========================================
   KONFIGURASI UNDANGAN DINI & MUL
========================================= */

// Ganti dengan nomor WhatsApp penerima.
// Gunakan kode negara tanpa tanda +.
const WHATSAPP_NUMBER = "6287836009233";

// Tanggal dan waktu acara
const WEDDING_DATE = new Date("2027-01-16T09:00:00+07:00").getTime();


/* =========================================
   MENGAMBIL ELEMEN HTML
========================================= */

const cover = document.getElementById("cover");
const mainContent = document.getElementById("mainContent");

const openInvitation = document.getElementById("openInvitation");

const guestName = document.getElementById("guestName");

const countdown = document.getElementById("countdown");

const rsvpForm = document.getElementById("rsvpForm");

const bgMusic = document.getElementById("bgMusic");

const musicToggle = document.getElementById("musicToggle");

const menuBtn = document.getElementById("menuBtn");

const menu = document.getElementById("menu");

const backToTop = document.getElementById("backToTop");

const copyDate = document.getElementById("copyDate");


/* =========================================
   1. NAMA TAMU UNDANGAN OTOMATIS
========================================= */

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if (guest && guestName) {
    guestName.textContent = guest.trim().replace(/\+/g, " ");
}


/* =========================================
   2. MEMBUKA UNDANGAN
========================================= */

if (openInvitation) {

    openInvitation.addEventListener("click", async () => {

        if (cover) {
            cover.classList.add("hidden");
        }

        if (mainContent) {
            mainContent.classList.remove("hidden");
        }

        document.body.classList.add("invitation-opened");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Memutar musik setelah interaksi pengguna
        if (bgMusic) {
            try {
                await bgMusic.play();

                if (musicToggle) {
                    musicToggle.classList.add("playing");
                    musicToggle.textContent = "♫";
                }

            } catch (error) {
                console.log("Musik belum dapat diputar:", error);
            }
        }

    });

}


/* =========================================
   3. COUNTDOWN PERNIKAHAN
========================================= */

function updateCountdown() {

    if (!countdown) return;

    const now = Date.now();

    const distance = WEDDING_DATE - now;

    if (distance <= 0) {

        countdown.innerHTML = `
            <div class="time-box">
                <strong>Hari Bahagia</strong>
                <span>SELAMAT MENEMPUH HIDUP BARU</span>
            </div>
        `;

        return;

    }

    const days = Math.floor(distance / 86400000);

    const hours = Math.floor(
        (distance % 86400000) / 3600000
    );

    const minutes = Math.floor(
        (distance % 3600000) / 60000
    );

    const seconds = Math.floor(
        (distance % 60000) / 1000
    );

    countdown.innerHTML = [

        [days, "HARI"],

        [hours, "JAM"],

        [minutes, "MENIT"],

        [seconds, "DETIK"]

    ].map(([number, label]) => `

        <div class="time-box">

            <strong>${number}</strong>

            <span>${label}</span>

        </div>

    `).join("");

}

// Jalankan countdown
updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================================
   4. MUSIK LATAR PLAY / PAUSE
========================================= */

if (musicToggle && bgMusic) {

    musicToggle.addEventListener("click", async () => {

        if (bgMusic.paused) {

            try {

                await bgMusic.play();

                musicToggle.textContent = "♫";

                musicToggle.classList.add("playing");

            } catch (error) {

                alert("Musik belum dapat diputar. Periksa file musik kamu.");

            }

        } else {

            bgMusic.pause();

            musicToggle.textContent = "♪";

            musicToggle.classList.remove("playing");

        }

    });

}


/* =========================================
   5. FORM RSVP WHATSAPP
========================================= */

if (rsvpForm) {

    rsvpForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const attendance = document.getElementById("attendance").value;

        const message = document.getElementById("message").value.trim();

        // Validasi nama
        if (!name) {

            alert("Silakan masukkan nama terlebih dahulu.");

            return;

        }

        // Validasi nomor WhatsApp
        if (
            WHATSAPP_NUMBER === "ISI_NOMOR_WHATSAPP_DI_SINI" ||
            !/^62\d{8,13}$/.test(WHATSAPP_NUMBER)
        ) {

            alert(
                "Nomor WhatsApp belum benar. Silakan periksa script.js."
            );

            return;

        }

        // Menyusun pesan WhatsApp
        const text = `Assalamu'alaikum Warahmatullahi Wabarakatuh.

Saya ingin mengonfirmasi undangan pernikahan:

Nama: ${name}

Konfirmasi Kehadiran: ${attendance}

Ucapan dan Doa:
${message || "-"}

Terima kasih.

Dini & Mul
16 Januari 2027`;

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

        // Membuka WhatsApp
        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

}


/* =========================================
   6. MENU NAVIGASI RESPONSIF
========================================= */

if (menuBtn && menu) {

    menuBtn.addEventListener("click", () => {

        const isOpen = menu.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        menuBtn.textContent = isOpen ? "✕" : "☰";

    });

    // Tutup menu setelah memilih navigasi
    menu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.textContent = "☰";

        });

    });

}


/* =========================================
   7. TOMBOL KEMBALI KE ATAS
========================================= */

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =========================================
   8. SALIN TANGGAL ACARA
========================================= */

if (copyDate) {

    copyDate.addEventListener("click", async () => {

        const dateText = "Sabtu, 16 Januari 2027 pukul 09.00 WIB";

        try {

            await navigator.clipboard.writeText(dateText);

            copyDate.textContent = "Tanggal Berhasil Disalin ✓";

            setTimeout(() => {

                copyDate.textContent = "Salin Tanggal Acara";

            }, 2000);

        } catch (error) {

            alert("Tidak dapat menyalin tanggal secara otomatis.");

        }

    });

}


/* =========================================
   9. ANIMASI SCROLL
========================================= */

const animatedElements = document.querySelectorAll(
    ".section, .person, .event-box, .location-card"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.12

    });

    animatedElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

} else {

    animatedElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* =========================================
   10. TAHUN OTOMATIS DI FOOTER
========================================= */

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()} Dini & Mul Wedding Invitation`;

}


/* =========================================
   11. STATUS WEBSITE
========================================= */

console.log("================================");

console.log("DINI & MUL WEDDING INVITATION");

console.log("Website berhasil dijalankan.");

console.log("Tanggal acara: 16 Januari 2027");

console.log("================================");
