import passport from "passport";
import jwt from "jsonwebtoken";
import LocalStrategy from "passport-local";
import { Strategy as JWTstrategy, ExtractJwt } from "passport-jwt";

import Users from "../models/user.js";

const { JWT_SECRET } = process.env;

export const generateToken = (user) => {
  try {
    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in env");
    }
    const expiryTime = "365d";
    return {
      token: jwt.sign(
        { _id: user._id, role: user.role, email: user.email }, // ✅ only safe fields
        JWT_SECRET,
        { expiresIn: expiryTime }
      ),
      userId: user._id,
    };
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const authenticateAuthToken = passport.authenticate("jwt", {
  session: false,
});

// ================= Local Strategy ================= //
export const LocalLoginStrategy = new LocalStrategy(
  {
    usernameField: "email",
    passwordField: "password",
  },
  async (email, password, done) => {
    try {
      const user = await Users.findOne({ email });
      if (!user || !(await user.validatePassword(password))) {
        return done(null, false, {
          error: "Invalid email or password.",
        });
      }
      return done(null, user);
    } catch (err) {
      done(err);
    }
  }
);

// ================= JWT Strategy ================= //
export const AuthenticationStrategy = new JWTstrategy(
  {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: JWT_SECRET,
  },
  async (jwtPayload, done) => {
    try {
      const user = await Users.findById(jwtPayload._id).lean(); // ✅ use only _id
      if (!user) {
        return done(null, false);
      }
      return done(null, user);
    } catch (err) {
      return done(err, false);
    }
  }
);
