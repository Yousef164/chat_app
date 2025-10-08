const { Server } = require("socket.io");

const verifySocketToken = require("../middlewares/verifySocketToken");

const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  console.log("🚀 Socket.IO initialized");

  io.use(verifySocketToken);

  io.on("connection", (socket) => {
    console.log(
      `🟢 User connected: ${socket.id}, userId: ${socket.user.userId}`
    );

    socket.on("joinRoom", (roomId) => {
      socket.join(roomId);
      console.log(`👥 User ${socket.user.userId} joined room: ${roomId}`);
    });

    socket.on("sendMessage", (data) => {
      console.log("📨 Message received:", data);
      io.to(data.room).emit("receiveMessage", {
        text: data.text,
      });
    });

    socket.on("disconnect", () => {
      console.log(`🔴 User disconnected: ${socket.user.userId}`);
    });
  });

  return io;
};

module.exports = initSocket;
