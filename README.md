
# 🎥 Video Processing App

A full-stack **Video Upload & Processing Application** that allows users to upload videos and view **real-time processing progress (0–100%)** using **Socket.io**.

This project demonstrates backend APIs, authentication, file uploads, database integration, and real-time communication between backend and frontend.

---

## 🚀 Features

- Upload video files
- Store video metadata in MongoDB
- JWT-based authentication
- Real-time video processing progress using Socket.io
- Live progress bar on frontend
- User-specific socket rooms
- Tested using Postman and browser

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- Multer (file uploads)
- JWT (authentication)
- Socket.io (real-time communication)

### Frontend
- HTML
- CSS
- JavaScript
- Socket.io Client

---

## 📁 Project Structure

### Backend Structure
```text
backend/
 ├── src/
 │   ├── app.js
 │   ├── server.js
 │   ├── config/
 │   │   └── db.js
 │   ├── models/
 │   │   ├── User.js
 │   │   └── Video.js
 │   ├── routes/
 │   │   ├── auth.routes.js
 │   │   └── video.routes.js
 │   ├── controllers/
 │   │   └── video.controller.js
 │   ├── middlewares/
 │   │   ├── auth.middleware.js
 │   │   └── upload.middleware.js
 │   └── utils/
 │       └── processVideo.js
 ├── testSocket.js
 ├── package.json
 └── .env



🖥️ Frontend

Overview

The frontend is a React-based application that allows users to upload videos and view real-time processing progress using Socket.io.

Tech Stack

React (Vite)

Axios

Socket.io Client

HTML / CSS / JavaScript

Folder Structure
frontend/
 ├── src/
 │   ├── components/
 │   │   ├── UploadVideo.jsx    # Video upload form
 │   │   ├── VideoList.jsx      # Shows uploaded videos & progress
 │   ├── services/
 │   │   ├── api.js             # Axios configuration
 │   │   ├── socket.js          # Socket.io client connection
 │   ├── App.jsx
 │   └── main.jsx
 ├── package.json
 └── vite.config.js

Setup Instructions
Install dependencies
cd frontend
npm install

Start frontend server
npm run dev


Frontend runs on:

http://localhost:5173


Environment Variables

Create a .env file inside the backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret


▶️ How to Run the Project
1️⃣ Backend Setup

cd backend
npm install
npm run dev

Backend server runs on:

http://localhost:5000


MongoDB connection will be established automatically.

The JWT token is required to authorize video uploads.

🔐 Authentication Flow

JWT token is stored in browser localStorage

Token is sent in request headers

Backend validates token before upload

📡 Socket.io Flow
Backend

Socket.io server runs on port 5000

Each user joins a socket room using userId

Video processing progress is emitted to that room

Frontend

Frontend connects to Socket.io server

Joins user-specific room

Receives video-progress events

Updates progress bar in real time

📡 Socket Events
Server → Client
Event	Payload
video-progress	{ videoId, progress }
Client → Server
Event	Payload
join	userId
🧪 Testing
API Testing (Postman)

Upload using multipart/form-data

Endpoint:

POST /api/videos/upload


Header:

Authorization: Bearer <JWT_TOKEN>

Socket Testing (Backend)
node testSocket.js


Expected output:

✅ Connected to socket server
📊 Progress update: 20
📊 Progress update: 40
📊 Progress update: 60
📊 Progress update: 80
📊 Progress update: 100

📊 Video Processing Flow