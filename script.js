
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
    // RSVP KONFIRMASI WHATSAPP
    // =====================================

    const rsvpForm = document.getElementById("rsvpForm");

    if (rsvpForm) {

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


            // Validasi nama
            if (!nama) {

                alert("Silakan masukkan nama Anda.");

                return;

            }


            // Isi pesan WhatsApp
            const isiPesan =

                "Assalamu'alaikum Wr. Wb.\n\n" +

                "*Konfirmasi Undangan Pernikahan Dini & Mul*\n\n" +

                "Nama: " + nama + "\n" +

                "Kehadiran: " + kehadiran + "\n" +

                "Ucapan dan doa: " +
                (pesan || "-") +

                "\n\nTerima kasih.";


            // Buka WhatsApp
            const url =
                "https://wa.me/" +
                nomorWhatsApp +
                "?text=" +
                encodeURIComponent(isiPesan);

            window.open(url, "_blank");

        });

    }

});
