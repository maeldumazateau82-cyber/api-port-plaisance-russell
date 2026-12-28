const token = localStorage.getItem("token");
const email = localStorage.getItem("email");

if (!token || !email) {
  window.location.href = "/";
}

const date = new Date();

document.querySelector("#date").textContent = date.toLocaleDateString("fr-FR");

async function getUser() {
  try {
    const response = await fetch(`/users/${email}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return;
    }

    const user = await response.json();

    document.querySelector("#username").textContent = user.username;

    document.querySelector("#email").textContent = user.email;
  } catch (error) {
    console.log(error);
  }
}
async function getReservations() {
  try {
    const response = await fetch("/catways", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const catways = await response.json();

    const tableau = document.querySelector("#reservationsEnCours");
    const aujourdHui = new Date();

    for (const catway of catways) {
      const responseReservations = await fetch(
        `/catways/${catway.catwayNumber}/reservations`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const reservations = await responseReservations.json();

      for (const reservation of reservations) {
        const debut = new Date(reservation.startDate);
        const fin = new Date(reservation.endDate);

        if (debut <= aujourdHui && fin >= aujourdHui) {
          tableau.innerHTML += `
            <tr>
              <td>${reservation.catwayNumber}</td>
              <td>${reservation.clientName}</td>
              <td>${reservation.boatName}</td>
              <td>${debut.toLocaleDateString("fr-FR")}</td>
              <td>${fin.toLocaleDateString("fr-FR")}</td>
            </tr>
          `;
        }
      }
    }

    if (tableau.innerHTML === "") {
      tableau.innerHTML = `
        <tr>
          <td colspan="5">Aucune réservation en cours</td>
        </tr>
      `;
    }
  } catch (error) {
    console.log(error);
  }
}
const logout = document.querySelector("#logout");

logout.addEventListener("click", async function () {
  try {
    await fetch("/logout", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    console.log(error);
  }

  localStorage.removeItem("token");
  localStorage.removeItem("email");

  window.location.href = "/";
});
getUser();
getReservations();
