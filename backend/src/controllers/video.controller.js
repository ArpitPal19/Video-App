
const Video = require("../models/Video");
const processVideo = require("../services/videoProcessor");

const uploadVideo = async (req, res) => {
  try {
    const video = await Video.create({
      userId: req.user.id,
      filename: req.file.filename,
      originalName: req.file.originalname,
    });

    const io = req.app.get("io");
    processVideo(video._id, io);

    res.status(201).json({
      message: "Video uploaded and processing started",
      video,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Upload failed" });
  }
};

const getMyVideos = async (req, res) => {
  try {
    const videos = await Video.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch videos" });
  }
};

module.exports = {
  uploadVideo,
  getMyVideos,
};


