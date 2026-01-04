
const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");
const upload = require("../middleware/upload");

const {
  uploadVideo,
  getMyVideos,
} = require("../controllers/video.controller");

router.post(
  "/upload",
  auth,
  role(["editor", "admin"]),
  upload.single("video"),
  uploadVideo
);

router.get("/my", auth, getMyVideos);

module.exports = router;

