const search = document.getElementById("search");
const sort = document.getElementById("sort");
const status = document.getElementById("status");
const catalog = document.getElementById("catalog");
const retry = document.getElementById("retry");
const loadMore = document.getElementById("load-more");

const params = new URLSearchParams(window.location.search);
let pokemonList = [];
let catalogLoaded = false;
let visibleCount = 30;

search.value = params.get("q") || "";
sort.value = params.get("sort") === "name" ? "name" : "number";

function showPokemon() {
    if (!catalogLoaded) {
        return;
    }

    const query = search.value.trim().toLowerCase();
    const matches = [];

    for (const pokemon of pokemonList) {
        const name = pokemon.name.replaceAll("-", " ");
        const number = String(pokemon.id).padStart(3, "0");
        if (pokemon.name.includes(query) || name.includes(query)
            || number === query || "#" + number === query
            || String(pokemon.id) === query) {
            matches.push(pokemon);
        }
    }

    if (sort.value === "name") {
        matches.sort((first, second) => first.name.localeCompare(second.name));
    }

    catalog.replaceChildren();
    for (const pokemon of matches.slice(0, visibleCount)) {
        const item = document.createElement("li");
        item.className = "col";

        const link = document.createElement("a");
        link.className = "pokemon-card card h-100 text-center text-decoration-none";
        const linkParams = new URLSearchParams();
        linkParams.set("name", pokemon.name);
        linkParams.set("q", search.value.trim());
        linkParams.set("sort", sort.value);
        link.href = "pokemon.html?" + linkParams.toString();

        const number = document.createElement("span");
        number.className = "entry-number";
        number.textContent = "#" + String(pokemon.id).padStart(3, "0");

        const image = document.createElement("img");
        image.src = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + pokemon.id + ".png";
        image.alt = "";
        image.width = 96;
        image.height = 96;
        image.loading = "lazy";
        image.addEventListener("error", function () {
            image.style.visibility = "hidden";
        });

        const name = document.createElement("span");
        name.className = "fw-bold pokemon-name";
        name.textContent = pokemon.name.replaceAll("-", " ");

        link.append(number, image, name);
        item.append(link);
        catalog.append(item);
    }

    if (matches.length === 0) {
        status.textContent = "No Pokémon found. Try another name or number.";
    } else {
        status.textContent = "Showing " + catalog.children.length + " of " + matches.length + " Pokémon";
    }

    loadMore.hidden = matches.length <= visibleCount;
}

async function loadPokemon() {
    retry.hidden = true;
    status.textContent = "Loading Pokémon…";

    try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=151&offset=0");
        if (!response.ok) {
            throw new Error("The catalog request failed.");
        }

        const data = await response.json();
        pokemonList = [];
        for (const pokemon of data.results) {
            const parts = pokemon.url.split("/");
            const id = Number(parts[parts.length - 2]);
            pokemonList.push({ name: pokemon.name, id: id });
        }
        pokemonList.sort((first, second) => first.id - second.id);
        catalogLoaded = true;
        showPokemon();
    } catch {
        status.textContent = "Couldn’t load the Pokédex. Check your connection and try again.";
        retry.hidden = false;
    }
}

function changeFilters() {
    visibleCount = 30;
    showPokemon();
}

search.addEventListener("input", changeFilters);
sort.addEventListener("change", changeFilters);
retry.addEventListener("click", loadPokemon);
loadMore.addEventListener("click", function () {
    const previousCount = catalog.children.length;
    visibleCount += 30;
    showPokemon();
    catalog.children[previousCount].querySelector("a").focus();
});

loadPokemon();
