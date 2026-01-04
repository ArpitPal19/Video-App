
import { useState } from "react";
import api from "../api/axios";

export default function UploadVideo({ onUpload }) {
  const [file, setFile] = useState(null);

  const upload = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("video", file);

    await api.post("/videos/upload", formData);
    alert("Upload started");

    onUpload(); 
  };

  return (
    <div>
      <h3>Upload Video</h3>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={upload}>Upload</button>
    </div>
  );
}
