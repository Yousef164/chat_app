const User = require("./schemas/userSchema");
const Messages = require("./schemas/messagesSchema");

exports.getUser = async (id, userIdFromToken) => {
  try {
    const receiver = await User.findById(id);
    const sender = await User.findById(userIdFromToken);

    if (!sender || !receiver) {
      throw { message: "user is not found", status: 400 };
    }

    const chatMessages = await Messages.find({
      $or: [
        { senderId: sender._id, receiverId: receiver._id },
        { senderId: receiver._id, receiverId: sender._id },
      ],
    }).sort({ _id: 1 });

    return { User: receiver, Messages: chatMessages };
  } catch (err) {
    throw { message: err.message, status: err.status };
  }
};
