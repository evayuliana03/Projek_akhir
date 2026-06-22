const games = [

{
  name:"FC 26",
  image:"img/fc26.jpg",
  rating:5
},

{
  name:"Tekken 8",
  image:"img/tekken8.jpg",
  rating:4.9
},

{
  name:"Spider Man 2",
  image:"img/spiderman2.jpg",
  rating:4.8
},

{
  name:"NBA 2K26",
  image:"img/nba.jpg",
  rating:4.9
},

{
  name:"GTA V",
  image:"img/gta5.jpg",
  rating:5
},

{
  name:"Resident Evil 4",
  image:"img/re4.jpg",
  rating:4.8
}

];

const container =
document.getElementById(
"gameContainer"
);

function tampilGame(data){

  container.innerHTML = "";

  data.forEach(game=>{

    container.innerHTML += `

      <div class="col-lg-3 col-md-4 col-6">

        <div class="game-item">

          <img
            src="${game.image}"
            class="game-img">

          <div class="game-title">
            ${game.name}
          </div>

          <div class="game-rating">
            ⭐ ${game.rating}
          </div>

        </div>

      </div>

    `;
  });

}

tampilGame(games);

document
.getElementById(
"searchGame"
)
.addEventListener(
"keyup",
function(){

  const keyword =
  this.value.toLowerCase();

  const hasil =
  games.filter(game=>

    game.name
    .toLowerCase()
    .includes(keyword)

  );

  tampilGame(hasil);

});