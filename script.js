const colors = {
    fire: "#ef4444",
    water: "#3b82f6",
    grass: "#22c55e",
    electric: "#facc15",
    psychic: "#ec4899",
    ice: "#06b6d4",
    dragon: "#7c3aed",
    ghost: "#6366f1"
};

const tiposPT = {
    fire: "Fogo",
    water: "Água",
    grass: "Planta",
    electric: "Elétrico",
    psychic: "Psíquico",
    ice: "Gelo",
    dragon: "Dragão",
    ghost: "Fantasma"
};

const statsPT = {
    hp: "HP",
    attack: "Ataque",
    defense: "Defesa",
    speed: "Velocidade",
    "special-attack": "Ataque Especial",
    "special-defense": "Defesa Especial"
};

async function buscarPokemon(nome) {

    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome}`
    );

    const pokemon = await response.json();

    document.getElementById("pokemonImage").src =
        pokemon.sprites.other["official-artwork"].front_default;

    document.getElementById("pokemonName").textContent =
        pokemon.name.toUpperCase();

    document.getElementById("pokemonNumber").textContent =
        `#${pokemon.id}`;

    document.getElementById("pokemonHeight").textContent =
        `Altura: ${pokemon.height / 10}m`;

    document.getElementById("pokemonWeight").textContent =
        `Peso: ${pokemon.weight / 10}kg`;

    const tipos = document.getElementById("pokemonTypes");
    tipos.innerHTML = "";

    pokemon.types.forEach(t => {

        tipos.innerHTML += `
   <span
   class="tipo"
   style="background:${colors[t.type.name] || '#666'}">
   ${tiposPT[t.type.name] || t.type.name}
   </span>`;
    });

    const stats = document.getElementById("stats");
    stats.innerHTML = "";

    pokemon.stats.forEach(stat => {

        stats.innerHTML += `
   <div class="stat">
     <p>
       ${statsPT[stat.stat.name] || stat.stat.name}
       (${stat.base_stat})
     </p>

     <div class="bar">
       <div
       class="fill"
       style="width:${Math.min(stat.base_stat, 100)}%">
       </div>
     </div>
   </div>`;
    });
}

document
    .getElementById("searchBtn")
    .addEventListener("click", () => {

        buscarPokemon(
            document.getElementById("pokemonInput").value
        );

    });

buscarPokemon("pikachu");
const toggle =
    document.getElementById("themeToggle");

toggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark")
            ? "dark"
            : "light"
    );

});

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}