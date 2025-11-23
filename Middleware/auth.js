import dotenv from "dotenv";
dotenv.config();

import jwt from "jsonwebtoken";
import { User } from "../Models/User.js";

export const isAuthenticated = async (req, res, next) => {
  const token = req.header("Auth");

  if (!token) {
    return res.json({ message: "login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.json({ message: "user not exist" });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.json({ message: "invalid token" });
  }
};
