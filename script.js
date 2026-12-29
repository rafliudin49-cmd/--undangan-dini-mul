
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // KONFIGURASI
    // =====================================

    // GANTI DENGAN NOMOR WHATSAPP PENERIMA
    // Format: 62 + nomor HP tanpa angka 0 di depan
    const nomorWhatsApp = "628xxxxxxxxxx";


    // =====================================
    // NAMA TAMU OTOMATIS
    // =====================================

    const params = new URLSearchParams(window.location.search);

    const namaTamu = params.get("to");

    const guestName = document.getElementById("guestName");

    if (namaTamu && namaTamu.trim() !== "") {
        guestName.textContent = namaTamu.trim();
    }


    // =====================================
    // BUKA UNDANGAN
    // =====================================

    const cover = document.getElementById("cover");
    const mainContent = document.getElementById("mainContent");
    const openButton = document.getElementById("openInvitation");

    const music = document.getElementById("weddingMusic");
    const musicButton = document.getElementById("musicToggle");

    openButton.addEventListener("click", async function () {

        cover.classList.add("hidden");
        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        try {
            await music.play();

            musicButton.classList.add("playing");
            musicButton.innerHTML =
                '<i class="fa-solid fa-pause"></i>';

            musicButton.setAttribute("aria-label", "Jeda musik");

        } catch (error) {

            console.log("Musik belum dapat diputar:", error);

        }

    });


    // =====================================
    // TOMBOL MUSIK
    // =====================================

    musicButton.addEventListener("click", async function () {

        if (music.paused) {

            try {

                await music.play();

                musicButton.classList.add("playing");

                musicButton.innerHTML =
                    '<i class="fa-solid fa-pause"></i>';

                musicButton.setAttribute("aria-label", "Jeda musik");

            } catch (error) {

                alert("Musik belum tersedia. Periksa file MP3.");

            }

        } else {

            music.pause();

            musicButton.classList.remove("playing");

            musicButton.innerHTML =
                '<i class="fa-solid fa-music"></i>';

            musicButton.setAttribute("aria-label", "Putar musik");

        }

    });


    // =====================================
    // COUNTDOWN
    // =====================================

    const weddingDate = new Date(
        "2027-01-16T09:00:00+07:00"
    ).getTime();

    function updateCountdown() {

        const now = Date.now();

        const distance = weddingDate - now;

        if (distance <= 0) {

            document.getElementById("countdown").innerHTML =
                "<h3>Hari Bahagia Telah Tiba!</h3>";

            return;

        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        document.getElementById("days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");

    }

    updateCountdown();

    setInterval(updateCountdown, 1000);


    // =====================================
    // RSVP WHATSAPP
    // =====================================

    const rsvpForm = document.getElementById("rsvpForm");

    rsvpForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nama = document
            .getElementById("name")
            .value.trim();

        const kehadiran = document
            .getElementById("attendance")
            .value;

        const pesan = document
            .getElementById("message")
            .value.trim();

        if (!nama) {

            alert("Silakan masukkan nama Anda.");

            return;

        }

        if (nomorWhatsApp === "6287836009233") {

            alert(
                "Nomor WhatsApp penerima belum diatur di script.js."
            );

            return;

        }

        const isiPesan =
            "Assalamu'alaikum Wr. Wb.\n\n" +
            "*Konfirmasi Undangan Pernikahan Dini & Mul*\n\n" +
            "Nama: " + nama + "\n" +
            "Kehadiran: " + kehadiran + "\n" +
            "Ucapan dan doa: " +
            (pesan || "-") +
            "\n\n" +
            "Terima kasih.";

        const url =
            "https://wa.me/" +
            nomorWhatsApp +
            "?text=" +
            encodeURIComponent(isiPesan);

        window.open(url, "_blank");

    });

});
