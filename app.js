function searchPokemon() {

    const name = searchInput.value.trim().toLowerCase();

    if (name === "") {
        message.textContent = "Please enter a Pokemon name";
        return;
    }

    const url = "https://pokeapi.co/api/v2/pokemon/" + name;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
        })
        .catch(error => {
            console.log(error);
            message.textContent = "Search failed";
        });
}