const User = require("./schemas/userSchema");

const {
    throwError,
  validateUsers,
  removeFriendRequest,
  alreadyFriends,
  existingRequest,
  existingSent
} = require("../utils/profileUsersUtils")

exports.getUser = async (id, userIdFromToken) => {
  try {
    const existingUser = await User.findById(id);

    if (!existingUser) {
      throw { message: "This user does not exist", status: 404 };
    }

    const relationStatus = await getRelationStatus(userIdFromToken, id);

    if (!relationStatus) {
      throw { message: "My token user not found", status: 500 };
    }

    return { existingUser, relationStatus };
  } catch (err) {
    throwError(err);
  }
};

exports.addUser = async (id, userIdFromToken) => {
  try {
    const receiver = await User.findById(id);
    const sender = await User.findById(userIdFromToken);
    validateUsers(receiver, sender);
    if (alreadyFriends(receiver, sender)) {
      throw { message: "users already friends", status: 204 };
    }
    if (existingRequest(sender, receiver) || existingSent(sender, receiver)) {
      throw { message: "Friend request already exists", status: 400 };
    }
    receiver.friendRequests.push({ name: sender.name, id: sender._id });
    sender.sentRequests.push({ name: receiver.name, id: receiver._id });
    await receiver.save();
    await sender.save();
    return { message: "✅ Friend request sent and stored successfully" };
  } catch (err) {
    throwError(err);
  }
};

exports.deleteUser = async (id, userIdFromToken) => {
  try {
    const tokenUser = await User.findById(userIdFromToken);
    const userDelete = await User.findById(id);
    validateUsers(tokenUser, userDelete);
    if (
      !alreadyFriends(userDelete, tokenUser) ||
      !alreadyFriends(tokenUser, userDelete)
    ) {
      throw { message: "He is not Your friend", status: 400 };
    }
    tokenUser.friends = tokenUser.friends.filter(
      (req) => req.id.toString() !== userDelete._id.toString()
    );
    userDelete.friends = userDelete.friends.filter(
      (req) => req.id.toString() !== tokenUser._id.toString()
    );
    await tokenUser.save();
    await userDelete.save();
    return { message: "🗑️ Friend deleted successfully" };
  } catch (err) {
    throwError(err);
  }
};

exports.acceptAdd = async (id, userIdFromToken) => {
  try {
    const sender = await User.findById(id);
    const receiver = await User.findById(userIdFromToken);
    validateUsers(receiver, sender);
    removeFriendRequest(receiver, sender);
    if (!alreadyFriends(receiver, sender)) {
      receiver.friends.push({ name: sender.name, id: sender._id });
    }
    if (!alreadyFriends(sender, receiver)) {
      sender.friends.push({ name: receiver.name, id: receiver._id });
    }
    await receiver.save();
    await sender.save();

    return { message: "✅ Friend added successfully" };
  } catch (err) {
    throwError(err);
  }
};

exports.rejectAdd = async (id, userIdFromToken) => {
  try {
    const receiver = await User.findById(userIdFromToken);
    const sender = await User.findById(id);
    validateUsers(receiver, sender);
    if (!existingRequest(sender, receiver) || !existingSent(sender, receiver)) {
      throw { message: "He is not send you any requests", status: 400 };
    }
    removeFriendRequest(receiver, sender);
    await receiver.save();
    await sender.save();
    return { message: "Rejected request succeffuly" };
  } catch (err) {
    throwError(err);
  }
};

exports.cancelAdd = async (id, userIdFromToken) => {
  try {
    const userFromToken = await User.findById(userIdFromToken);
    const user = await User.findById(id);
    validateUsers(user, userFromToken);
    removeFriendRequest(user, userFromToken);
    return { message: "Cancel request successfuly" };
  } catch (err) {
    throwError(err);
  }
};
