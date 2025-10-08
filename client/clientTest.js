const { io } = require("socket.io-client");

const senderId = "68e30965c4544a20883c4c5c";
const receiverId = "68e3094cc4544a20883c4c59";
const text = "Hello from user1!";

const socket = io("http://localhost:3000", {
  transports: ["websocket"],
  auth: {
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGUzMDk2NWM0NTQ0YTIwODgzYzRjNWMiLCJpYXQiOjE3NTk4NjU5NjEsImV4cCI6MTc1OTg2OTU2MX0.sJ_MSbxgWjbDLipHvRpNUg05ZObnSC5rvDaOKueHTp8"
  }
});

socket.on("connect", () => {
  console.log("✅ User is connected", socket.id);

  socket.emit("joinRoom", "room1");

  socket.emit("sendMessage", {
    senderId: senderId,
    receiverId: receiverId,
    text: text,
  });
});

socket.on("receiveMessage", (data) => {
  console.log("📩 New message: ", data);
});

socket.on("disconnect", () => {
  console.log("❌ user is disconnected");
});
