const throwError = (err) => {
  throw { message: err.message, status: err.status };
};

const validateUsers = (receiver, sender) => {
  if (!receiver || !sender) {
    throw { message: "user not found", status: 404 };
  }
};

const removeFriendRequest = (sender, receiver) => {
  receiver.friendRequests = receiver.friendRequests.filter(
    (req) => req.id.toString() !== sender._id.toString()
  );

  sender.sentRequests = sender.sentRequests.filter(
    (req) => req.id.toString() !== receiver._id.toString()
  );
};

const alreadyFriends = (user1, user2) => {
  return user1.friends.some((f) => f.id.toString() === user2._id.toString());
};

const existingRequest = (sender, receiver) => {
  return receiver.friendRequests.some(
    (req) => req.id.toString() === sender._id.toString()
  );
};

const existingSent = (sender, receiver) => {
  return (existSentSender = sender.sentRequests.some(
    (req) => req.id.toString() === receiver._id.toString()
  ));
};

const getRelationStatus = async (myId, otherUserId) => {
  const me = await User.findById(myId);

  if (!me) return null;

  if (me.friends.some((friend) => friend.id === otherUserId)) {
    return "friend";
  }

  if (me.sentRequests.some((req) => req.id === otherUserId)) {
    return "request_sent";
  }

  if (me.friendRequests.some((req) => req.id === otherUserId)) {
    return "request_received";
  }

  return "no_relation";
};

module.exports = {
  throwError,
  validateUsers,
  removeFriendRequest,
  alreadyFriends,
  existingRequest,
  existingSent,
  getRelationStatus
};
