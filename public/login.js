const form = document.querySelector("#login");
const error = document.querySelector("#error");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  try {
    const response = await fetch("/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    if (!response.ok) {
      message.textContent = "Identifiants incorrects";
      return;
    }

    const data = await response.json();

    localStorage.setItem("token", data.token);
    localStorage.setItem("email", email);
    window.location.href = "/dashboard.html";

    message.textContent = "Connexion réussie";
  } catch (error) {
    message.textContent = "Erreur de connexion au serveur";
  }
});
