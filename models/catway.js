var mongoose = require("mongoose");

var catwaySchema = new mongoose.Schema({
  catwayNumber: {
    type: Number,
    required: true,
    unique: true,
  },
  catwayType: {
    type: String,
    required: true,
    enum: ["long", "short"],
  },
  catwayState: {
    type: String,
    required: true,
  },
});

var Catway = mongoose.model("catwayModel", catwaySchema, "catways");

module.exports = Catway;
