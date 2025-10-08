const mongoose = require("mongoose");

messagesSchema = mongoose.Schema({
    senderId: {
        type: String,
        required: true
    },

    receiverId: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    }
})

Messages = new mongoose.model("messages", messagesSchema);

module.exports = Messages;