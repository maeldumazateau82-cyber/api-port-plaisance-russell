/**
 * Gestion des utilisateurs de la capitainerie.
 * @module Users
 */
var express = require("express");
const User = require("../models/user");
var router = express.Router();
const bcrypt = require("bcrypt");
const checkAuth = require("../middlewares/auth");

/* GET users listing. */
/**
 * Récupère la liste des utilisateurs.
 *
 * Route HTTP : GET /users
 *
 * @function getUsers
 * @memberof module:Users
 * @returns {Array} Liste des utilisateurs sans mot de passe.
 */
router.get("/", async function (req, res, next) {
  const users = await User.find().select("-password");
  res.send(users);
});
/**
 * Récupère un utilisateur grâce à son adresse email.
 *
 * Route HTTP : GET /users/:email
 *
 * @function getUser
 * @memberof module:Users
 * @param {string} email - Adresse email recherchée.
 * @returns {Object} Utilisateur sans mot de passe.
 */
router.get("/:email", checkAuth, async function (req, res, next) {
  const email = req.params.email;
  const user = await User.findOne({ email }).select("-password");
  if (!user) {
    res.status(404).send("Utilisateur introuvable");
  } else {
    res.send(user);
  }
});
/**
 * Modifie le nom ou l'adresse email d'un utilisateur.
 *
 * Route HTTP : PUT /users/:email
 *
 * @function updateUser
 * @memberof module:Users
 * @param {string} email - Adresse email actuelle.
 * @param {string} username - Nouveau nom.
 * @param {string} newEmail - Nouvelle adresse email.
 * @returns {Object} Utilisateur modifié.
 */
router.post("/", checkAuth, async function (req, res, next) {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  const newUser = {
    username: req.body.username,
    email: req.body.email,
    password: hashedPassword,
  };
  const user = await User.create(newUser);
  const userResponse = user.toObject();
  delete userResponse.password;
  res.status(201).send(userResponse);
});

router.put("/:email", checkAuth, async function (req, res, next) {
  const email = req.params.email;
  const updatedUser = {
    username: req.body.username,
    email: req.body.email,
  };
  const user = await User.findOneAndUpdate({ email: email }, updatedUser, {
    returnDocument: "after",
    runValidators: true,
  }).select("-password");
  if (!user) {
    res.status(404).send("Utilisateur introuvable");
  } else {
    res.send(user);
  }
});

router.delete("/:email", checkAuth, async function (req, res, next) {
  const email = req.params.email;
  const userMail = await User.deleteOne({ email });
  if (userMail.deletedCount === 0) {
    res.status(404).send("Compte introuvable");
  } else {
    res.status(200).send("Compte supprimer");
  }
});

module.exports = router;
