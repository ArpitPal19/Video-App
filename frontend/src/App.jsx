
import { useState } from "react";
import UploadVideo from "./components/UploadVideo";
import VideoList from "./components/VideoList";

export default function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h2>Video Processing App</h2>

      <UploadVideo onUpload={() => setRefresh(!refresh)} />
      <VideoList refresh={refresh} />
    </div>
  );
}

