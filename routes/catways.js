/**
 * Gestion des catways du port de plaisance Russell.
 * @module Catways
 */
var express = require("express");
var router = express.Router();
var Catway = require("../models/catway");

/* GET catways listing. */
/**
 * Récupère la liste de tous les catways.
 *
 * @name GET /catways
 * @function
 * @memberof module:Catways
 * @returns {Array} Liste des catways.
 */
router.get("/", async function (req, res, next) {
  const catways = await Catway.find();
  res.send(catways);
});
/**
 * Récupère un catway grâce à son numéro.
 *
 * Route HTTP : GET /catways/:number
 *
 * @function getCatway
 * @memberof module:Catways
 * @param {number} number - Numéro du catway.
 * @returns {Object} Catway trouvé.
 */
router.get("/:number", async function (req, res, next) {
  const number = req.params.number;
  const catway = await Catway.findOne({ catwayNumber: number });
  if (!catway) {
    res.status(404).send("Catway introuvable");
  } else {
    res.send(catway);
  }
});
/**
 * Crée un nouveau catway.
 *
 * Route HTTP : POST /catways
 *
 * @function createCatway
 * @memberof module:Catways
 * @param {number} catwayNumber - Numéro unique du catway.
 * @param {string} catwayType - Type du catway : long ou short.
 * @param {string} catwayState - Description de son état.
 * @returns {Object} Catway créé.
 */
router.post("/", async function (req, res, next) {
  const newCatway = {
    catwayNumber: req.body.catwayNumber,
    catwayType: req.body.catwayType,
    catwayState: req.body.catwayState,
  };

  const catway = await Catway.create(newCatway);
  res.status(201).send(catway);
});
/**
 * Modifie la description de l'état d'un catway.
 *
 * Route HTTP : PUT /catways/:number
 *
 * @function updateCatway
 * @memberof module:Catways
 * @param {number} number - Numéro du catway.
 * @param {string} catwayState - Nouvelle description de l'état.
 * @returns {Object} Catway modifié.
 */
router.put("/:number", async function (req, res, next) {
  const number = req.params.number;

  const updatedCatway = {
    catwayState: req.body.catwayState,
  };

  const catway = await Catway.findOneAndUpdate(
    { catwayNumber: number },
    updatedCatway,
    { returnDocument: "after", runValidators: true },
  );

  if (!catway) {
    res.status(404).send("Catway introuvable");
  } else {
    res.send(catway);
  }
});
/**
 * Supprime un catway grâce à son numéro.
 *
 * Route HTTP : DELETE /catways/:number
 *
 * @function deleteCatway
 * @memberof module:Catways
 * @param {number} number - Numéro du catway.
 * @returns {string} Message de confirmation.
 */
router.delete("/:number", async function (req, res, next) {
  const number = req.params.number;
  const catway = await Catway.deleteOne({ catwayNumber: number });
  if (catway.deletedCount === 0) {
    res.status(404).send("Catway introuvable");
  } else {
    res.status(200).send("Catway supprimer");
  }
});
module.exports = router;
