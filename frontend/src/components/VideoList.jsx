
import { useEffect, useState } from "react";
import api from "../api/axios";
import socket from "../socket/socket";

export default function VideoList({ refresh }) {
  const [videos, setVideos] = useState([]);

  const fetchVideos = async () => {
    const res = await api.get("/videos/my");
    setVideos(res.data);
  };

  useEffect(() => {
    fetchVideos();
  }, [refresh]); 

  useEffect(() => {
    socket.on("video-progress", ({ videoId, progress }) => {
      setVideos((prev) =>
        prev.map((v) =>
          v._id === videoId ? { ...v, progress } : v
        )
      );
    });

    return () => socket.off("video-progress");
  }, []);

  return (
    <div>
      <h3>My Videos</h3>

      {videos.length === 0 && <p>No videos yet</p>}

      {videos.map((v) => (
        <div key={v._id}>
          <p>{v.originalName}</p>
          <progress value={v.progress} max="100" />
          <span>{v.progress}%</span>
        </div>
      ))}
    </div>
  );
}
