const mongoose = require("mongoose");

const oppSchema = new mongoose.Schema({
  title: String,
  category: String,
  duration: String,
  startDate: String,
  description: String,
  userId: String
});

module.exports = mongoose.model("Opportunity", oppSchema);