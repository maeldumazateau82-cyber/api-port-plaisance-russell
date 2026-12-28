var mongoose = require("mongoose");

var reservationSchema = new mongoose.Schema({
  catwayNumber: {
    type: Number,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  clientName: {
    type: String,
    required: true,
  },
  boatName: {
    type: String,
    required: true,
  },
});

var Reservation = mongoose.model(
  "Reservation",
  reservationSchema,
  "reservations",
);

module.exports = Reservation;
