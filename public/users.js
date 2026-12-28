const token = localStorage.getItem("token");

const form = document.querySelector("#userForm");
const message = document.querySelector("#message");
const userList = document.querySelector("#userList");

async function getUsers() {
  const response = await fetch("/users", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const users = await response.json();

  userList.innerHTML = "";

  for (const user of users) {
    const ligne = document.createElement("tr");

    const valeurs = [user.username, user.email];

    for (const valeur of valeurs) {
      const cellule = document.createElement("td");
      cellule.textContent = valeur;
      ligne.appendChild(cellule);
    }

    const actions = document.createElement("td");

    const modifier = document.createElement("button");
    modifier.textContent = "Modifier";

    modifier.addEventListener("click", function () {
      modifierUser(user);
    });

    const supprimer = document.createElement("button");
    supprimer.textContent = "Supprimer";

    supprimer.addEventListener("click", function () {
      supprimerUser(user.email);
    });

    actions.appendChild(modifier);
    actions.appendChild(supprimer);

    ligne.appendChild(actions);
    userList.appendChild(ligne);
  }
}
form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const username = document.querySelector("#username").value;
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  const response = await fetch("/users", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      username,
      email,
      password,
    }),
  });

  if (response.ok) {
    message.textContent = "Utilisateur ajouté";
    form.reset();
    getUsers();
  } else {
    message.textContent = "Erreur lors de l'ajout";
  }
});
async function modifierUser(user) {
  const username = prompt("Nouveau nom :", user.username);

  if (username === null) return;

  const email = prompt("Nouvel email :", user.email);

  if (email === null) return;

  const response = await fetch(`/users/${user.email}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      username,
      email,
    }),
  });

  if (response.ok) {
    message.textContent = "Utilisateur modifié";
    getUsers();
  } else {
    message.textContent = "Erreur lors de la modification";
  }
}
async function supprimerUser(email) {
  const confirmation = confirm("Voulez-vous supprimer cet utilisateur ?");

  if (!confirmation) return;

  const response = await fetch(`/users/${email}`, {
    method: "DELETE",

    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.ok) {
    message.textContent = "Utilisateur supprimé";
    getUsers();
  } else {
    message.textContent = "Erreur lors de la suppression";
  }
}
getUsers();
