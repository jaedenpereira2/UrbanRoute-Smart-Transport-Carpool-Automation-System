const mongoose = require("mongoose");

const CarpoolSchema = new mongoose.Schema({
  userId: String,
  name: String,
  start: String,
  end: String,
  time: String,
  startCoords: {
    lat: Number,
    lng: Number,
  },
  endCoords: {
    lat: Number,
    lng: Number,
  },
  status: String,
  matchedWith: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Carpool", CarpoolSchema);
