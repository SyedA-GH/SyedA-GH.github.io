function getCatFacts() {
    let message = document.getElementById("message");
    message.textContent = "Loading cat facts...";

    fetch("https://brianobruno.github.io/cats.json", { method: "GET" })
        .then(function(response) {
            if (response.ok === false) {
                throw new Error("Could not load cat facts.");
            }
            return response.json();
        })
        .then(function(data) {
            data.facts.sort(function(a, b) {
                return a.factId - b.factId;
            });

            let table = document.getElementById("catFacts");
            table.textContent = "";

            for (let i = 0; i < data.facts.length; i++) {
                let row = table.insertRow();
                let idCell = row.insertCell();
                let factCell = row.insertCell();

                idCell.textContent = data.facts[i].factId;
                factCell.textContent = data.facts[i].text;
            }

            document.getElementById("catPicture").src = data.catPhoto;
            document.getElementById("catPicture").alt = "Cat picture from the REST API";
            message.textContent = "Cat facts loaded!";
        })
        .catch(function(error) {
            message.textContent = "Could not load cat facts. Please try again.";
        });
}
