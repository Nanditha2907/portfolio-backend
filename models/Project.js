const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  title: String,
  desc: String,
  tech: String
});

module.exports = mongoose.model("Project", ProjectSchema);