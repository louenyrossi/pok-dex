const params =
new URLSearchParams(window.location.search);

const tipo = params.get("tipo");

const nomes = {
 fire:"Pokémon de Fogo",
 water:"Pokémon de Água",
 grass:"Pokémon de Planta",
 electric:"Pokémon Elétricos",
 psychic:"Pokémon Psíquicos",
 ice:"Pokémon de Gelo",
 dragon:"Pokémon Dragões",
 ghost:"Pokémon Fantasmas"
};

document.getElementById("titulo").textContent =
nomes[tipo] || tipo;

async function carregar(){

 const response = await fetch(
 `https://pokeapi.co/api/v2/type/${tipo}`
 );

 const data = await response.json();

 const lista =
 document.getElementById("listaPokemon");

 lista.innerHTML = "";

 data.pokemon.slice(0,100).forEach((p) => {

   const nome = p.pokemon.name;

   const id =
   p.pokemon.url.split("/")[6];

   lista.innerHTML += `
   <div class="card-mini">

     <img
     src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png">

     <h3>${nome}</h3>

     <p>#${id}</p>

   </div>`;
 });
}

carregar();