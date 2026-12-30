
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // KONFIGURASI WHATSAPP
    // =====================================

    const nomorWhatsApp = "6287836009233";


    // =====================================
    // NAMA TAMU OTOMATIS
    // =====================================

    const params = new URLSearchParams(window.location.search);

    const namaTamu = params.get("to");

    const guestName = document.getElementById("guestName");

    if (namaTamu && guestName) {
        guestName.textContent = namaTamu.trim();
    }


    // =====================================
    // BUKA UNDANGAN
    // =====================================

    const cover = document.getElementById("cover");

    const mainContent = document.getElementById("mainContent");

    const openButton = document.getElementById("openInvitation");

    if (openButton) {

        openButton.addEventListener("click", function () {

            if (cover) {
                cover.classList.add("hidden");
            }

            if (mainContent) {
                mainContent.classList.remove("hidden");
            }

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =====================================
    // RSVP WHATSAPP
    // =====================================

    const rsvpForm = document.getElementById("rsvpForm");

    if (rsvpForm) {

        rsvpForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const namaInput = document.getElementById("name");

            const attendanceInput = document.getElementById("attendance");

            const messageInput = document.getElementById("message");


            // Ambil data formulir
            const nama = namaInput ? namaInput.value.trim() : "";

            const kehadiran = attendanceInput
                ? attendanceInput.value
                : "";

            const pesan = messageInput
                ? messageInput.value.trim()
                : "";


            // Validasi nama
            if (!nama) {

                alert("Silakan masukkan nama Anda.");

                if (namaInput) {
                    namaInput.focus();
                }

                return;

            }


            // Susun pesan WhatsApp
            const isiPesan =

                "Assalamu'alaikum Wr. Wb.\n\n" +

                "*Konfirmasi Undangan Pernikahan Dini & Mul*\n\n" +

                "Nama: " + nama + "\n" +

                "Kehadiran: " + kehadiran + "\n" +

                "Ucapan dan doa: " + (pesan || "-") +

                "\n\nTerima kasih.";


            // Buat tautan WhatsApp
            const url =

                "https://wa.me/" +

                nomorWhatsApp +

                "?text=" +

                encodeURIComponent(isiPesan);


            // Buka WhatsApp
            window.open(url, "_blank");

        });

    }

});
