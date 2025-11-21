const Folder = require("../models/Folder");

exports.createFolder = async (req, res) => {
  try {
    const folder = await Folder.create({
      name: req.body.name,
      parent: req.body.parent || null,
      user: req.user.id
    });

    res.json(folder);
  } catch (err) {
    res.status(500).json({ msg: "Error creating folder" });
  }
};

exports.getFolders = async (req, res) => {
  try {
    const folders = await Folder.find({ user: req.user.id });
    res.json(folders);
  } catch {
    res.status(500).json({ msg: "Error" });
  }
};

exports.getFolderTree = async (req, res) => {
  try {
    const folders = await Folder.find({ user: req.user.id }).lean();

    const map = {};
    folders.forEach((f) => {
      f.children = [];
      map[f._id] = f;
    });

    const roots = [];

    folders.forEach((f) => {
      if (f.parent) map[f.parent]?.children.push(f);
      else roots.push(f);
    });

    res.json(roots);
  } catch {
    res.status(500).json({ msg: "Tree error" });
  }
};
