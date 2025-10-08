const User = require("./schemas/userSchema");

function throwError(err) {
  throw { message: err.message, status: err.status };
}

exports.getAllFriends = async (id) => {
  try {
    const user = await User.findById(id);
    if (!user) {
      throw { message: "My token user not found", status: 500 };
    }
    const friendsDetails = await Promise.all(
      user.friends.map(async (friend) => {
        const friendData = await User.findById(friend.id).exec();
        return {
          id: friendData._id,
          name: friendData.name,
          image: friendData.image,
          phoneNumber: friendData.phoneNumber,
        };
      })
    );

    return { friendsDetails };
  } catch (err) {
    throwError(err);
  }
};

exports.deleteFriend = async (myId, friendId) => {
  try {
    await User.findByIdAndUpdate(myId, { $pull: { friends: friendId } });
    await User.findByIdAndUpdate(friendId, { $pull: { friends: myId } });

    return { message: "Friend removed successfully" };
  } catch (err) {
    throwError(err);
  }
};
