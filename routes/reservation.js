/**
 * Gestion des réservations du port de plaisance Russell.
 * @module Reservations
 */
var express = require("express");
var router = express.Router({ mergeParams: true });
var Reservation = require("../models/reservation");
const Catway = require("../models/catway");
/**
 * Récupère les réservations d'un catway.
 *
 * Route HTTP : GET /catways/:id/reservations
 *
 * @function getReservations
 * @memberof module:Reservations
 * @param {number} id - Numéro du catway.
 * @returns {Array} Liste des réservations.
 */
router.get("/", async function (req, res, next) {
  const catwayNumber = req.params.id;
  const reservations = await Reservation.find({ catwayNumber });
  res.send(reservations);
});

/**
 * Récupère une réservation précise d'un catway.
 *
 * Route HTTP : GET /catways/:id/reservations/:idReservation
 *
 * @function getReservation
 * @memberof module:Reservations
 * @param {number} id - Numéro du catway.
 * @param {string} idReservation - Identifiant MongoDB.
 * @returns {Object} Réservation trouvée.
 */
router.get("/:idReservation", async function (req, res, next) {
  const catwayNumber = req.params.id;
  const idReservation = req.params.idReservation;
  const reservation = await Reservation.findOne({
    catwayNumber,
    _id: idReservation,
  });
  if (!reservation) {
    res.status(404).send("réservation introuvable");
  } else {
    res.send(reservation);
  }
});
/**
 * Crée une réservation pour un catway.
 *
 * Route HTTP : POST /catways/:id/reservations
 *
 * @function createReservation
 * @memberof module:Reservations
 * @param {number} id - Numéro du catway.
 * @param {string} clientName - Nom du client.
 * @param {string} boatName - Nom du bateau.
 * @param {string} startDate - Date de début au format AAAA-MM-JJ.
 * @param {string} endDate - Date de fin au format AAAA-MM-JJ.
 * @returns {Object} Réservation créée.
 */
router.post("/", async function (req, res, next) {
  const catwayNumber = req.params.id;
  const newReservation = {
    catwayNumber,
    clientName: req.body.clientName,
    boatName: req.body.boatName,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
  };

  const reservation = await Reservation.create(newReservation);
  res.status(201).send(reservation);
});
/**
 * Modifie une réservation existante.
 *
 * Route HTTP : PUT /catways/:id/reservations
 *
 * L'identifiant de la réservation est transmis
 * dans le corps de la requête.
 *
 * @function updateReservation
 * @memberof module:Reservations
 * @param {number} id - Numéro du catway.
 * @param {string} idReservation - Identifiant MongoDB.
 * @param {string} clientName - Nom du client.
 * @param {string} boatName - Nom du bateau.
 * @param {string} startDate - Date de début.
 * @param {string} endDate - Date de fin.
 * @returns {Object} Réservation modifiée.
 */
router.put("/", async function (req, res, next) {
  const catwayNumber = req.params.id;
  const idReservation = req.body.idReservation;
  const updatedReservation = {
    clientName: req.body.clientName,
    boatName: req.body.boatName,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
  };
  const reservation = await Reservation.findOneAndUpdate(
    {
      catwayNumber,
      _id: idReservation,
    },
    updatedReservation,
    { new: true },
  );
  if (!reservation) {
    res.status(404).send("Réservation introuvable");
  } else {
    res.send(reservation);
  }
});

router.delete("/:idReservation", async function (req, res, next) {
  const catwayNumber = req.params.id;
  const idReservation = req.params.idReservation;

  const result = await Reservation.deleteOne({
    catwayNumber,
    _id: idReservation,
  });

  if (result.deletedCount === 0) {
    res.status(404).send("Réservation introuvable");
  } else {
    res.status(200).send("Réservation supprimée");
  }
});

module.exports = router;
