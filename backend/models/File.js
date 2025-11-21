const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
  {
    filename: String,
    storedName: String,
    path: String,
    size: Number,
    mimeType: String,
    parent: { type: mongoose.Schema.Types.ObjectId, ref: "Folder", default: null },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("File", fileSchema);
