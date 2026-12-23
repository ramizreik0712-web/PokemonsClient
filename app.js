const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const pokemonList = document.getElementById("pokemonList");
let pokemons = [];

searchBtn.addEventListener("click", searchPokemon);

function searchPokemon() {

    const name = searchInput.value.trim().toLowerCase();

    if (name === "") {
        message.textContent = "Please enter a Pokemon name";
        return;
    }

    const url = "https://pokeapi.co/api/v2/pokemon/" + name;

    fetch(url)
        .then(response => {

            if (!response.ok) {
                throw new Error("Pokemon not found");
            }

            return response.json();
        })
        .then(data => {

            const pokemon = {
                id: data.id,
                name: data.name,
                image: data.sprites.front_default,
                height: data.height / 10,
                weight: data.weight / 10,
                type: data.types[0].type.name
            };

            // בדיקה האם הפוקימון כבר קיים
            const exists = pokemons.some(p => p.id === pokemon.id);

            if (exists) {
                message.textContent = "Pokemon already exists";
                return;
            }

            // הוספה למערך רק אם הפוקימון לא קיים
            pokemons.push(pokemon);
            savePokemons();

            console.log(pokemons);

            //step 7
            if (pokemon.type === "water") {
                console.log("%cWATER", "color: blue");
            }
            else if (pokemon.type === "fire") {
                console.log("%cFIRE", "color: orange");
            }
            else {
                console.log(pokemon.type);
            }

            message.textContent = "";

            displayPokemons();
        })
        .catch(error => {
            message.textContent = error.message;
        });

} // סיום searchPokemon

function displayPokemons() {

    pokemonList.innerHTML = "";

    pokemons.forEach(pokemon => {

        pokemonList.innerHTML += `
            <div class="card">

                <h2>${pokemon.name}</h2>

                <img src="${pokemon.image}"
                     alt="${pokemon.name}">

                <p>ID: ${pokemon.id}</p>

                <p>Height: ${pokemon.height} m</p>

                <p>Weight: ${pokemon.weight} kg</p>

                <p>Type: ${pokemon.type}</p>
                <button onclick="removePokemon(${pokemon.id})">
    Remove
</button>

            </div>
        `;
    });
}



function savePokemons() {

    const json = JSON.stringify(pokemons);

    localStorage.setItem("pokemons", json);
}

function loadPokemons() {

    const json = localStorage.getItem("pokemons");

    if (json !== null) {

        pokemons = JSON.parse(json);
    }
}

function removePokemon(id) {

    pokemons = pokemons.filter(pokemon => pokemon.id !== id);

    savePokemons();

    displayPokemons();
}

loadPokemons();

displayPokemons();