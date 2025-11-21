const express = require("express");
const multer = require("multer");
const auth = require("../middleware/auth");

const {
  uploadFile,
  listFiles,
  downloadFile,
  deleteFile
} = require("../controllers/fileController");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/upload", auth, upload.single("file"), uploadFile);
router.get("/all", auth, listFiles);
router.get("/download/:id", auth, downloadFile);
router.delete("/:id", auth, deleteFile);

module.exports = router;
