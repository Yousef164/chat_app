const User = require("./schemas/userSchema");

exports.getAllUsers = async (search, page, limit, skip) => {
  try {
    const searchQuery = (search)
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { numberPhone: { $regex: search, $options: "i" } },
          ],
        }
      : {};
    
    const totalUsers = await User.countDocuments(searchQuery)
    
    const users = await User.find(searchQuery).skip(skip).limit(limit)

    return{
        page,
        totalPages: Math.ceil(totalUsers / limit),
        totalUsers,
        users
    }

  } catch (err) {
    throw { message: err.message, status: err.status };
  }
};
