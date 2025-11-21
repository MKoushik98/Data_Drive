const express = require("express");
const auth = require("../middleware/auth");
const {
  createFolder,
  getFolders,
  getFolderTree
} = require("../controllers/folderController");

const router = express.Router();

router.post("/create", auth, createFolder);
router.get("/all", auth, getFolders);
router.get("/tree", auth, getFolderTree);

module.exports = router;
