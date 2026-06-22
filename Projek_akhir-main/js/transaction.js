const data =
    JSON.parse(
        localStorage.getItem(
            "reservasi"
        )
    );

if (!data) {
    window.location.href =
        "reservation.html";
}

// SUMMARY
document.getElementById(
    "sum-nama"
).innerHTML =
    data.nama;

document.getElementById(
    "sum-tanggal"
).innerHTML =
    data.tanggal;

document.getElementById(
    "order-room-nama"
).innerHTML =
    data.room;

document.getElementById(
    "order-room-harga"
).innerHTML =
    "Rp" +
    data.harga.toLocaleString(
        "id-ID"
    ) +
    "/Jam";

// Emoji room
let emoji = "🎮";

if (data.room === "VIP") {
    emoji = "⭐";
}

if (data.room === "VVIP") {
    emoji = "👑";
}

document.getElementById(
    "order-room-emoji"
).innerHTML =
    emoji;

// Durasi
let durasi =
    data.durasi;

let totalSnack =
    0;

// Render durasi
const durGrid =
    document.getElementById(
        "dur-grid"
    );

for (
    let i = 1;
    i <= 4;
    i++
) {
    durGrid.innerHTML += `
        <div
            class="dur-item ${i === durasi
            ? "selected"
            : ""
        }"
            data-jam="${i}">

            <div class="dur-jam">
                ${i}
            </div>

            <div class="dur-price-label">
                JAM
            </div>

        </div>
    `;
}

// Snack
const snackData = [
    {
        nama: "Popcorn",
        emoji: "🍿",
        harga: 5000
    },
    {
        nama: "Kentang",
        emoji: "🍟",
        harga: 7000
    },
    {
        nama: "Soft Drink",
        emoji: "🥤",
        harga: 3000
    }
];

const snackGrid =
    document.getElementById(
        "snack-grid"
    );

snackData.forEach(
    snack => {

        snackGrid.innerHTML += `
        <div
            class="snack-card"
            data-harga="${snack.harga}">

            <span class="snack-emoji">
                ${snack.emoji}
            </span>

            <div class="snack-name">
                ${snack.nama}
            </div>

            <div class="snack-price">
                Rp${snack.harga.toLocaleString("id-ID")}
            </div>

        </div>
        `;
    }
);

// Payment
const payOpts =
    document.getElementById(
        "pay-opts"
    );

[
    "Cash",
    "QRIS",
    "Transfer"
].forEach(
    pay => {

        payOpts.innerHTML += `
        <div class="pay-option">
            <div class="pay-name">
                ${pay}
            </div>
        </div>
        `;
    }
);

// Function hitung
function hitung() {

    totalSnack = 0;

    document
        .querySelectorAll(
            ".snack-card.selected"
        )
        .forEach(card => {

            totalSnack +=
                Number(
                    card.dataset.harga
                );

        });

    const total =
        (
            data.harga *
            durasi
        ) +
        totalSnack;

    document.getElementById(
        "sum-durasi"
    ).innerHTML =
        durasi +
        " Jam";

    document.getElementById(
        "sum-jam-selesai"
    ).innerHTML =
        (
            14 +
            durasi
        ) +
        ":00 WIB";

    document.getElementById(
        "sum-harga-room"
    ).innerHTML =
        "Rp" +
        (
            data.harga *
            durasi
        )
            .toLocaleString(
                "id-ID"
            );

    document.getElementById(
        "sum-total"
    ).innerHTML =
        "Rp" +
        total.toLocaleString(
            "id-ID"
        );
}

hitung();

// Event durasi
document
    .querySelectorAll(
        ".dur-item"
    )
    .forEach(item => {

        item.onclick =
            function () {

                document
                    .querySelectorAll(
                        ".dur-item"
                    )
                    .forEach(
                        x =>
                            x.classList.remove(
                                "selected"
                            )
                    );

                this.classList.add(
                    "selected"
                );

                durasi =
                    Number(
                        this.dataset.jam
                    );

                hitung();

            };

    });

// Event snack
document
    .querySelectorAll(
        ".snack-card"
    )
    .forEach(card => {

        card.onclick =
            function () {

                this.classList.toggle(
                    "selected"
                );

                hitung();

            };

    });

// Payment
document
    .querySelectorAll(
        ".pay-option"
    )
    .forEach(pay => {

        pay.onclick =
            function () {

                document
                    .querySelectorAll(
                        ".pay-option"
                    )
                    .forEach(
                        x =>
                            x.classList.remove(
                                "selected"
                            )
                    );

                this.classList.add(
                    "selected"
                );

                document.getElementById(
                    "btn-konfirmasi"
                ).disabled =
                    false;

                document.getElementById(
                    "btn-konfirmasi"
                ).innerHTML =
                    "Konfirmasi Pesanan";

            };

    });

// Modal
document.getElementById(
    "btn-konfirmasi"
).onclick =
    function () {

        document.getElementById(
            "modal-nama"
        ).innerHTML =
            data.nama;

        document.getElementById(
            "modal-room"
        ).innerHTML =
            data.room;

        document.getElementById(
            "modal-tanggal"
        ).innerHTML =
            data.tanggal;

        document.getElementById(
            "modal-total"
        ).innerHTML =
            document.getElementById(
                "sum-total"
            ).innerHTML;

        document.getElementById(
            "modal-booking-code"
        ).innerHTML =
            "MPS-" +
            Math.floor(
                100000 +
                Math.random() *
                900000
            );

        new bootstrap.Modal(
            document.getElementById(
                "modal-sukses"
            )
        ).show();

    };