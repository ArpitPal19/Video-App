
const { io } = require("socket.io-client");

console.log("Starting socket test...");

const socket = io("http://localhost:5000"); 

socket.on("connect", () => {
  console.log("✅ Connected to socket server:", socket.id);
});

socket.on("video-progress", (data) => {
  console.log("📊 Progress update:", data);
});

socket.on("connect_error", (err) => {
  console.error("❌ Connection error:", err.message);
});



