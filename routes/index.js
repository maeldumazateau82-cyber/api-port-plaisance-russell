/**
 * Authentification des utilisateurs de la capitainerie.
 * @module Authentification
 */
var express = require("express");
var router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});
/**
 * Authentifie un utilisateur et génère un token JWT.
 *
 * Route HTTP : POST /login
 *
 * @function login
 * @memberof module:Authentification
 * @param {string} email - Adresse email.
 * @param {string} password - Mot de passe.
 * @returns {Object} Token JWT.
 */
router.post("/login", async function (req, res, next) {
  const email = req.body.email;
  const password = req.body.password;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).send("Identifiants incorrects");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).send("Mot de passe incorrect");
  }
  const token = jwt.sign({ userID: user.id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  res.status(200).send({ token });
});
/**
 * Confirme la déconnexion de l'application.
 *
 * Route HTTP : GET /logout
 *
 * Le frontend supprime le token enregistré localement.
 * Le token reste valide jusqu'à son expiration.
 *
 * @function logout
 * @memberof module:Authentification
 * @returns {string} Message de confirmation.
 */
router.get("/logout", async function (req, res, next) {
  res.status(200).send("Déconnexion réussie");
});
module.exports = router;
