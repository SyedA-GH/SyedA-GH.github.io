const params = new URLSearchParams(window.location.search);
const requestedName = (params.get("name") || "").trim().toLowerCase();
const status = document.getElementById("status");
const retry = document.getElementById("retry");
const details = document.getElementById("details");
const artwork = document.getElementById("artwork");
const description = document.getElementById("description");

const backParams = new URLSearchParams();
if (params.get("q")) {
    backParams.set("q", params.get("q"));
}
if (params.get("sort") === "name") {
    backParams.set("sort", "name");
}
if (backParams.toString()) {
    document.getElementById("back").href = "index.html?" + backParams.toString();
}

function displayName(value) {
    return value.replaceAll("-", " ");
}

function showMissingArtwork() {
    artwork.hidden = true;
    document.getElementById("artwork-missing").hidden = false;
}

function showDetails(pokemon) {
    const heading = document.getElementById("name");
    heading.textContent = displayName(pokemon.name);
    document.title = heading.textContent + " | Kanto Pokédex";
    document.getElementById("number").textContent = "#" + String(pokemon.id).padStart(3, "0");
    document.getElementById("height").textContent = pokemon.height / 10 + " m";
    document.getElementById("weight").textContent = pokemon.weight / 10 + " kg";

    const imageUrl = pokemon.sprites.other?.["official-artwork"]?.front_default
        || pokemon.sprites.front_default;
    if (imageUrl) {
        artwork.alt = displayName(pokemon.name);
        artwork.src = imageUrl;
        artwork.hidden = false;
    } else {
        showMissingArtwork();
    }

    const types = document.getElementById("types");
    for (const entry of pokemon.types) {
        const badge = document.createElement("span");
        badge.className = "badge rounded-pill type-badge pokemon-name";
        badge.textContent = displayName(entry.type.name);
        types.append(badge);
    }

    const abilities = document.getElementById("abilities");
    for (const entry of pokemon.abilities) {
        const item = document.createElement("li");
        item.className = "pokemon-name";
        item.textContent = displayName(entry.ability.name);
        if (entry.is_hidden) {
            item.textContent += " (hidden ability)";
        }
        abilities.append(item);
    }

    const stats = document.getElementById("stats");
    for (const entry of pokemon.stats) {
        const item = document.createElement("li");
        item.className = "stat-row py-2";

        const label = document.createElement("span");
        label.className = "pokemon-name";
        label.textContent = entry.stat.name === "hp" ? "HP" : displayName(entry.stat.name);

        const bar = document.createElement("progress");
        bar.max = 255;
        bar.value = entry.base_stat;
        bar.setAttribute("aria-hidden", "true");

        const value = document.createElement("strong");
        value.textContent = entry.base_stat;
        item.append(label, bar, value);
        stats.append(item);
    }

    details.hidden = false;
}

async function loadDescription(speciesName) {
    description.textContent = "Loading species description…";

    try {
        const url = "https://pokeapi.co/api/v2/pokemon-species/" + encodeURIComponent(speciesName) + "/";
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("The species request failed.");
        }

        const species = await response.json();
        for (const entry of species.flavor_text_entries) {
            if (entry.language.name === "en") {
                description.textContent = entry.flavor_text.replace(/\s+/g, " ").trim();
                return;
            }
        }
        description.textContent = "No English species description is available.";
    } catch {
        description.textContent = "The species description is temporarily unavailable.";
    }
}

async function loadDetails() {
    retry.hidden = true;
    if (requestedName === "") {
        status.textContent = "Choose a Pokémon from the Pokédex to see its details.";
        return;
    }

    status.textContent = "Loading Pokémon…";
    try {
        const url = "https://pokeapi.co/api/v2/pokemon/" + encodeURIComponent(requestedName) + "/";
        const response = await fetch(url);
        if (response.status === 404) {
            status.textContent = "Pokémon not found. Go back and choose an entry from the Pokédex.";
            return;
        }
        if (!response.ok) {
            throw new Error("The detail request failed.");
        }

        const pokemon = await response.json();
        showDetails(pokemon);
        status.textContent = "";
        await loadDescription(pokemon.species.name);
    } catch {
        status.textContent = "Couldn’t load Pokémon details. Check your connection and try again.";
        retry.hidden = false;
    }
}

artwork.addEventListener("error", showMissingArtwork);
retry.addEventListener("click", loadDetails);
loadDetails();
