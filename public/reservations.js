const token = localStorage.getItem("token");

const form = document.querySelector("#reservationForm");
const message = document.querySelector("#message");
const reservationList = document.querySelector("#reservationList");

async function getReservations() {
  const response = await fetch("/catways", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const catways = await response.json();

  reservationList.innerHTML = "";

  for (const catway of catways) {
    const response = await fetch(
      `/catways/${catway.catwayNumber}/reservations`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const reservations = await response.json();

    for (const reservation of reservations) {
      const ligne = document.createElement("tr");

      const valeurs = [
        reservation.catwayNumber,
        reservation.clientName,
        reservation.boatName,
        new Date(reservation.startDate).toLocaleDateString("fr-FR"),
        new Date(reservation.endDate).toLocaleDateString("fr-FR"),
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
        modifierReservation(reservation);
      });

      const supprimer = document.createElement("button");
      supprimer.textContent = "Supprimer";

      supprimer.addEventListener("click", function () {
        supprimerReservation(reservation.catwayNumber, reservation._id);
      });

      actions.appendChild(modifier);
      actions.appendChild(supprimer);

      ligne.appendChild(actions);
      reservationList.appendChild(ligne);
    }
  }
}
form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const catwayNumber = document.querySelector("#number").value;
  const clientName = document.querySelector("#client").value;
  const boatName = document.querySelector("#boat").value;
  const startDate = document.querySelector("#start").value;
  const endDate = document.querySelector("#end").value;

  const response = await fetch(`/catways/${catwayNumber}/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      clientName,
      boatName,
      startDate,
      endDate,
    }),
  });

  if (response.ok) {
    message.textContent = "Réservation ajoutée";
    form.reset();
    getReservations();
  } else {
    message.textContent = "Erreur lors de l'ajout";
  }
});
async function modifierReservation(reservation) {
  const clientName = prompt("Nom du client :", reservation.clientName);

  if (clientName === null) return;

  const boatName = prompt("Nom du bateau :", reservation.boatName);

  if (boatName === null) return;

  const startDate = prompt(
    "Date de début (AAAA-MM-JJ) :",
    new Date(reservation.startDate).toISOString().slice(0, 10),
  );

  if (startDate === null) return;

  const endDate = prompt(
    "Date de fin (AAAA-MM-JJ) :",
    new Date(reservation.endDate).toISOString().slice(0, 10),
  );

  if (endDate === null) return;

  const response = await fetch(
    `/catways/${reservation.catwayNumber}/reservations`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        idReservation: reservation._id,
        clientName,
        boatName,
        startDate,
        endDate,
      }),
    },
  );

  if (response.ok) {
    message.textContent = "Réservation modifiée";
    getReservations();
  } else {
    message.textContent = "Erreur lors de la modification";
  }
}
async function supprimerReservation(number, id) {
  const confirmation = confirm("Voulez-vous supprimer cette réservation ?");

  if (!confirmation) return;

  const response = await fetch(`/catways/${number}/reservations/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.ok) {
    message.textContent = "Réservation supprimée";
    getReservations();
  } else {
    message.textContent = "Erreur lors de la suppression";
  }
}

getReservations();
