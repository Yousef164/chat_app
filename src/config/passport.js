const google = require("passport-google-oauth20").Strategy;

const User = require("../models/schemas/userSchema");
const { clientId, clientSecret, callbackURL } = require("./env");

module.exports = (passport) => {
  passport.use(
    new google(
      {
        clientID: clientId,
        clientSecret: clientSecret,
        callbackURL: callbackURL,
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          let user = await User.findOne({ googleId: profile.id });
          if (!user) {
            newUser = new User({
              googleId: profile.id,
              name: profile.displayName,
              image: profile.photos?.[0]?.value,
            });
            user = await newUser.save();
          }
          
          return done(null, user);
        } catch (err) {
          return done(err, false);
        }
      }
    )
  );
};
