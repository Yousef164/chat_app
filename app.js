const express = require("express");
const { Server } = require("socket.io");
const passport = require("passport");
const http = require("http");
const cors = require("cors");
const path = require("path");


const { port } = require("./src/config/env");
const connectDB = require("./src/config/db");
const initSocket = require("./src/config/socket");
const initPassport = require("./src/config/passport");

initPassport(passport);

const app = express();
const server = http.createServer(app);
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "./src/images")))
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());
connectDB();


const homeRoute     = require("./src/routes/home.route");
const authRoute     = require("./src/routes/auth.route");
const friendsRoute  = require("./src/routes/friends.route");
const chatRoute     = require("./src/routes/chat.route")
const profileUsers  = require("./src/routes/profileUsers.route");
const errorHandler  = require("./src/middlewares/errorHandelr");



app.use("/auth", authRoute);
app.use("/home", homeRoute);
app.use("/chat", chatRoute)
app.use("/friends", friendsRoute);
app.use("/profile", profileUsers);
app.use(errorHandler);


const io = initSocket(server);

server.listen(port, () => console.log(`server listen on PORT: ${port}`));