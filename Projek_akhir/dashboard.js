
const rooms = [
  {
    id:1,
    nama:"Reguler A",
    tipe:"Reguler",
    harga:15000,
    status:"kosong",
    selesai:"-",
    gambar:"img/reguler1.jpg"
  },
  {
    id:2,
    nama:"Reguler B",
    tipe:"Reguler",
    harga:15000,
    status:"terisi",
    selesai:"15.00",
    gambar:"img/reguler2.jpg"
  },
  {
    id:3,
    nama:"VIP 1",
    tipe:"VIP",
    harga:35000,
    status:"booking",
    selesai:"16.00",
    gambar:"img/vip1.jpg"
  },
  {
    id:4,
    nama:"VIP 2",
    tipe:"VIP",
    harga:35000,
    status:"kosong",
    selesai:"-",
    gambar:"img/vip2.jpg"
  },
  {
    id:5,
    nama:"VVIP 1",
    tipe:"VVIP",
    harga:60000,
    status:"terisi",
    selesai:"18.00",
    gambar:"img/vvip1.jpg"
  },
  {
    id:6,
    nama:"VVIP 2",
    tipe:"VVIP",
    harga:60000,
    status:"kosong",
    selesai:"-",
    gambar:"img/vvip2.jpg"
  }
];
/* ========= DATA JADWAL ========= */

const schedules = [

{
 room:"VIP 1",
 customer:"Aldi",
 jam:"14.00 - 16.00",
 status:"terisi"
},

{
 room:"Reguler B",
 customer:"Fajar",
 jam:"13.00 - 15.00",
 status:"terisi"
},

{
 room:"VIP 2",
 customer:"Siti",
 jam:"15.00 - 17.00",
 status:"booking"
}
];



/* ========= KPI ========= */

function renderKPI(){
const kosong = rooms.filter(
r=>r.status=="kosong"
).length;

const penuh = rooms.filter(
r=>r.status=="terisi"
).length;

const booking = rooms.filter(
r=>r.status=="booking"
).length;

document.getElementById("kpi-kosong").innerHTML = kosong;
document.getElementById("kpi-penuh").innerHTML = penuh;
document.getElementById("kpi-booking").innerHTML = booking;
document.getElementById("badge-kosong").innerHTML =
kosong + " Kosong";
}

/* ========= ROOM GRID ========= */

function renderRoom(){
const grid = document.getElementById("room-grid");
grid.innerHTML="";
rooms.forEach(room=>{
let warna="";
let text="";
if(room.status=="kosong"){
warna="#D1FAE5";
text="🟢 Kosong";
}

else if(room.status=="terisi"){
warna="#FEE2E2";
text="🔴 Terisi";
}

else{
warna="#FEF3C7";
text="🟡 Booking";
}

grid.innerHTML += `
<div class="col-md-4 col-lg-3 mb-3">

<div class="room-cell"
style="background:${warna}">

<img src="${room.gambar || 'img/reguler1.jpg'}"
class="room-img">


<h6>${room.nama}</h6>

<p>${room.tipe}</p>

<strong>${text}</strong>

<br>

<small>
Selesai : ${room.selesai}
</small>


</div>

</div>
`;
});
}
/* ========= JADWAL ========= */

function renderSchedule(){

const list =
document.getElementById("jadwal-list");

list.innerHTML="";
schedules.forEach(item=>{
list.innerHTML += `
<div class="schedule-item">
<div class="sched-room">
${item.room}
</div>
<div class="sched-customer">
${item.customer}
</div>
<div class="sched-time">
${item.jam}
</div>
</div>
`;
});
}

renderKPI();
renderRoom();
renderSchedule();