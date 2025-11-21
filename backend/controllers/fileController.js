const File = require("../models/File");
const fs = require("fs");
const path = require("path");

exports.uploadFile = async (req, res) => {
  try {
    const file = await File.create({
      filename: req.file.originalname,
      storedName: req.file.filename,
      path: req.file.path,
      size: req.file.size,
      mimeType: req.file.mimetype,
      parent: req.body.parent || null,
      user: req.user.id
    });

    res.json(file);
  } catch {
    res.status(500).json({ msg: "Upload failed" });
  }
};

exports.listFiles = async (req, res) => {
  try {
    const files = await File.find({ user: req.user.id });
    res.json(files);
  } catch {
    res.status(500).json({ msg: "Error listing" });
  }
};

exports.downloadFile = async (req, res) => {
  try {
    const file = await File.findOne({ _id: req.params.id, user: req.user.id });
    if (!file) return res.status(404).json({ msg: "Not found" });

    res.download(path.resolve(file.path), file.filename);
  } catch {
    res.status(500).json({ msg: "Download error" });
  }
};

exports.deleteFile = async (req, res) => {
  try {
    const file = await File.findOne({ _id: req.params.id, user: req.user.id });
    if (!file) return res.status(404).json({ msg: "Not found" });

    fs.unlink(file.path, () => {});
    await File.deleteOne({ _id: file._id });

    res.json({ msg: "Deleted" });
  } catch {
    res.status(500).json({ msg: "Delete error" });
  }
};
