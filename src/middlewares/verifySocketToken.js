const { verifyJWT } = require("../utils/jwtUtils");

const verifySocketToken = (socket, next) => {
  try {
    const token =
      socket.handshake.auth?.token || socket.handshake.headers?.authorization;

    if (!token) {
      console.log("❌ No token provided");
      return next(new Error("Authentication error: No token"));
    }

    const decoded = verifyJWT(token);

    if (!decoded) {
      console.log("❌ Invalid token");
      return next(new Error("Authentication error: Invalid token"));
    }

    socket.user = decoded;
    next();
  } catch (err) {
    console.error("❌ Socket auth error:", err.message);
    next(new Error("Authentication failed"));
  }
};

module.exports = verifySocketToken;
