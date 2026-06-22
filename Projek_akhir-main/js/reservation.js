const form =
    document.getElementById(
        "reservationForm"
    );

const nama =
    document.getElementById(
        "nama"
    );

const tanggal =
    document.getElementById(
        "tanggal"
    );

const room =
    document.getElementById(
        "room"
    );

const duration =
    document.getElementById(
        "duration"
    );

const jamMulai =
    document.getElementById(
        "jamMulai"
    );

const jamSelesai =
    document.getElementById(
        "jamSelesai"
    );

const total =
    document.getElementById(
        "total"
    );

// =====================
// HITUNG TOTAL + JAM
// =====================

function hitung() {

    let harga =
        Number(
            room.value
        );

    let durasi =
        Number(
            duration.value
        );

    let totalHarga =
        harga * durasi;

    total.innerHTML =
        "Rp" +
        totalHarga.toLocaleString(
            "id-ID"
        );

    let mulai =
        Number(
            jamMulai.value
        );

    let selesai =
        mulai +
        durasi;

    // Tutup jam 02.00
    if (selesai > 26) {

        Swal.fire({
            icon: "warning",
            title: "Jam Operasional",
            text:
                "Main tidak boleh melewati pukul 02:00 WIB."
        });

        duration.value = 1;

        durasi = 1;

        selesai =
            mulai + 1;

        totalHarga =
            harga;

        total.innerHTML =
            "Rp" +
            totalHarga.toLocaleString(
                "id-ID"
            );
    }

    if (selesai >= 24) {
        selesai =
            selesai - 24;
    }

    jamSelesai.value =
        selesai
            .toString()
            .padStart(
                2,
                "0"
            ) +
        ":00 WIB";
}

hitung();

room.onchange =
    hitung;

duration.onchange =
    hitung;

jamMulai.onchange =
    hitung;

// =====================
// SUBMIT
// =====================

form.addEventListener(
    "submit",
    function (e) {

        e.preventDefault();

        let valid =
            true;

        if (
            nama.value.trim() ===
            ""
        ) {

            nama.classList.add(
                "is-invalid"
            );

            valid =
                false;

        } else {

            nama.classList.remove(
                "is-invalid"
            );
        }

        if (
            tanggal.value ===
            ""
        ) {

            tanggal.classList.add(
                "is-invalid"
            );

            valid =
                false;

        } else {

            tanggal.classList.remove(
                "is-invalid"
            );
        }

        if (!valid) {
            return;
        }

        // =====================
        // SIMPAN DATA
        // =====================

        let data = {

            nama:
                nama.value,

            tanggal:
                tanggal.value,

            room:
                room.options[
                    room.selectedIndex
                ].text,

            harga:
                Number(
                    room.value
                ),

            durasi:
                Number(
                    duration.value
                ),

            jamMulai:
                jamMulai.options[
                    jamMulai
                        .selectedIndex
                ].text,

            jamSelesai:
                jamSelesai.value,

            total:
                total.innerHTML
        };

        localStorage.setItem(
            "reservasi",
            JSON.stringify(
                data
            )
        );

        window.location.href =
            "transaction.html";
    }
);