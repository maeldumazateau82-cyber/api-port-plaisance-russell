var mongoose = require("mongoose");

mongoose
  .connect(process.env.URL_MONGO)
  .then((v) => {
    console.log("Connexion à MongoDB réussie");
  })
  .catch((e) => {
    console.log("Erreur de connexion à MongoDB", e);
  });
