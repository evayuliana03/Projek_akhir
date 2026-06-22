const rooms = [

    {
        id: 1,
        name: "Regular Room 1",
        type: "Regular",
        price: 10000,
        image: "img/room1.jpg",
        status: true
    },

    {
        id: 2,
        name: "VIP Room 1",
        type: "VIP",
        price: 20000,
        image: "img/room2.jpg",
        status: false
    },

    {
        id: 3,
        name: "VVIP Room 1",
        type: "VVIP",
        price: 35000,
        image: "img/room3.jpg",
        status: true
    }

];

const container =
    document.getElementById("roomContainer");

function tampilRoom(filter = "all") {

    container.innerHTML = "";

    const result =
        filter === "all"
            ? rooms
            : rooms.filter(
                room =>
                    room.type === filter
            );

    result.forEach(room => {

        container.innerHTML += `

        <div class="col-lg-4 col-md-6 mb-4">

            <div class="room-card ${room.status ? "available" : "full"}">

                <img
                    src="${room.image}"
                    class="room-img">

                <div class="room-body">

                    <div class="room-name">
                        ${room.name}
                    </div>

                    <div class="price">
                        Rp${room.price.toLocaleString("id-ID")}/Jam
                    </div>

                    <div class="facility">

                        🎮 PS5 <br>
                        ❄ AC <br>
                        📶 Free WiFi <br>
                        🛋 Sofa Nyaman

                    </div>

                    <div class="mt-4">

                        ${room.status

                ?

                `<button
                    class="btn-book btn-success"
                    onclick="
                        window.location.href=
                        'reservation.html?nama=${encodeURIComponent(room.name)}&harga=${room.price}'
                    ">

                    🟢 Pesan Sekarang

                </button>`

                :

                `<button
                    class="btn-book btn-danger"
                    disabled>

                    🔴 Full

                </button>`
            }

                    </div>

                </div>

            </div>

        </div>

        `;

    });

}

tampilRoom();

document
    .querySelectorAll(".filter-btn")
    .forEach(btn => {

        btn.addEventListener(
            "click",
            function () {

                tampilRoom(
                    this.dataset.filter
                );

            }
        );

    });