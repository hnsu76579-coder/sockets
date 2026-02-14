const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// Endpoint for Spring Boot to send updates
app.post("/emit-slot-update", (req, res) => {
  const data = req.body;

  console.log("Received update from Spring Boot:", data);

  io.emit("slot-update", data);

  res.status(200).send("Broadcasted");
});
app.post("/emit-reset-all", (req, res) => {
  io.emit("reset-all");
  res.send("Reset event emitted");
});
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Socket server running on port", PORT);
});

