const dotenv = require("dotenv");

dotenv.config();

module.exports = {
    port: process.env.PORT || 3000,
    db: process.env.DB_CONNECT,
    jwtSecret: process.env.JWT_SECRET
}
