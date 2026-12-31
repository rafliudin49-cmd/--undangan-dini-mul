/* =====================================
   WEDDING INVITATION
   DINI & MUL
===================================== */

// NOMOR WHATSAPP UNTUK RSVP
// GANTI DENGAN NOMOR WHATSAPP YANG BENAR
const whatsappNumber = "6287836009233";


// =====================================
// AMBIL NAMA TAMU DARI URL
// =====================================

const urlParams = new URLSearchParams(
    window.location.search
);

const guestName =
    urlParams.get("to") || "Tamu Undangan";

const guestLocation =
    urlParams.get("lokasi") || "Di Tempat";


// TAMPILKAN NAMA TAMU

const guestNameElement =
    document.getElementById("guestName");

const guestLocationElement =
    document.getElementById("guestLocation");

if (guestNameElement) {
    guestNameElement.textContent = guestName;
}

if (guestLocationElement) {
    guestLocationElement.textContent =
        guestLocation === "Di Tempat"
            ? guestLocation
            : "di " + guestLocation;
}


// =====================================
// BUKA UNDANGAN
// =====================================

const cover = document.getElementById("cover");

const mainContent =
    document.getElementById("mainContent");

const openButton =
    document.getElementById("openInvitation");

document.body.style.overflow = "hidden";

if (openButton) {

    openButton.addEventListener("click", function () {

        cover.classList.add("hide");

        mainContent.classList.add("show");

        document.body.style.overflow = "auto";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// RSVP WHATSAPP
// =====================================

const sendRSVP =
    document.getElementById("sendRSVP");

if (sendRSVP) {

    sendRSVP.addEventListener("click", function () {

        const name = document
            .getElementById("rsvpName")
            .value.trim();

        const attendance = document
            .getElementById("attendance")
            .value;

        const message = document
            .getElementById("rsvpMessage")
            .value.trim();


        // VALIDASI NAMA

        if (name === "") {

            alert("Silakan masukkan nama Anda terlebih dahulu.");

            document.getElementById("rsvpName").focus();

            return;
        }


        // VALIDASI NOMOR WHATSAPP

        if (whatsappNumber.includes("X")) {

            alert(
                "Nomor WhatsApp pemilik undangan belum diatur."
            );

            return;
        }


        // SUSUN PESAN WHATSAPP

        const whatsappMessage =
`Assalamualaikum Warahmatullahi Wabarakatuh.

Konfirmasi Kehadiran Undangan Pernikahan Dini & Mul.

Nama: ${name}

Nama Tamu Undangan: ${guestName}

Lokasi Tamu: ${guestLocation}

Konfirmasi Kehadiran: ${attendance}

Ucapan dan Doa:
${message || "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah."}

Terima kasih.

Wassalamualaikum Warahmatullahi Wabarakatuh.`;


        // BUAT LINK WHATSAPP

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);


        // BUKA WHATSAPP

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

}