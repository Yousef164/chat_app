const { io } = require("socket.io-client");

const socket = io("http://localhost:3000", {
  transports: ["websocket"],
  auth: {
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGUzMDk2NWM0NTQ0YTIwODgzYzRjNWMiLCJpYXQiOjE3NTk4NjU5NjEsImV4cCI6MTc1OTg2OTU2MX0.sJ_MSbxgWjbDLipHvRpNUg05ZObnSC5rvDaOKueHTp8"
  }
});

socket.on("connect", () => {
  console.log("✅ Sender connected:", socket.id);

  socket.emit("joinRoom", "chatRoom1");

  socket.emit("sendMessage", {
    room: "chatRoom1",
    text: "hello my friend 👋",
  });
});
