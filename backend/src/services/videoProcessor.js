
const Video = require("../models/Video");

module.exports = async function processVideo(videoId, io) {
  let progress = 0;

  const interval = setInterval(async () => {
    progress += 20;

    await Video.findByIdAndUpdate(videoId, {
      status: "processing",
      progress,
    });

    io.emit("video-progress", {
      videoId,
      progress,
    });

    if (progress >= 100) {
      clearInterval(interval);
      await Video.findByIdAndUpdate(videoId, {
        status: "completed",
      });
    }
  }, 1000);
};
