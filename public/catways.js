
const token = localStorage.getItem("token");

const form = document.querySelector("#catwayForm");
const message = document.querySelector("#message");
const catwayList = document.querySelector("#catwayList");


async function getCatways() {
  const response = await fetch("/catways", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const catways = await response.json();

  catwayList.innerHTML = "";

  for (const catway of catways) {
    const ligne = document.createElement("tr");

    const valeurs = [
      catway.catwayNumber,
      catway.catwayType,
      catway.catwayState,
    ];

    for (const valeur of valeurs) {
      const cellule = document.createElement("td");
      cellule.textContent = valeur;
      ligne.appendChild(cellule);
    }

    const actions = document.createElement("td");

    const modifier = document.createElement("button");
    modifier.textContent = "Modifier";

    modifier.addEventListener("click", function () {
      modifierCatway(catway.catwayNumber);
    });

    const supprimer = document.createElement("button");
    supprimer.textContent = "Supprimer";

    supprimer.addEventListener("click", function () {
      supprimerCatway(catway.catwayNumber);
    });

    actions.appendChild(modifier);
    actions.appendChild(supprimer);

    ligne.appendChild(actions);
    catwayList.appendChild(ligne);
  }
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const catwayNumber = document.querySelector("#number").value;
  const catwayType = document.querySelector("#type").value;
  const catwayState = document.querySelector("#state").value;

  const response = await fetch("/catways", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      catwayNumber,
      catwayType,
      catwayState,
    }),
  });

  if (response.ok) {
    message.textContent = "Catway ajouté";

    form.reset();

    getCatways();
  } else {
    message.textContent = "Erreur lors de l'ajout";
  }
});

async function modifierCatway(number) {
  const catwayState = prompt("Nouvel état du catway :");

  if (!catwayState) {
    return;
  }

  const response = await fetch(`/catways/${number}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      catwayState,
    }),
  });

  if (response.ok) {
    message.textContent = "Catway modifié";

    getCatways();
  } else {
    message.textContent = "Erreur lors de la modification";
  }
}
async function supprimerCatway(number) {
  const confirmation = confirm("Voulez-vous supprimer ce catway ?");

  if (!confirmation) {
    return;
  }

  const response = await fetch(`/catways/${number}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.ok) {
    message.textContent = "Catway supprimé";

    getCatways();
  } else {
    message.textContent = "Erreur lors de la suppression";
  }
}

getCatways();
