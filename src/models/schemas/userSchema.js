const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  googleId: {
    type: String,
    unique: true,
    sparse: true
  },
  name: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: Number,
    unique: true,
    sparse: true
  },
  image: {
    type: String,
    default: ""
  },
  friends: {
    type: [{ name: String, image: String, id: String }],
    default: [],
  },
  friendRequests: {
    type: [{ name: String, id: String }],
    default: [],
  },
  sentRequests: {
    type: [{ name: String, id: String }],
    default: [],
  },
});

const User = new mongoose.model("user", userSchema);
module.exports = User;
