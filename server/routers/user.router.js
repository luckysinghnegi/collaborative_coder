import express from "express";
import User from "../models/user.model.js";
import {
  registerUser,
  loginUser,
  currentUser,
} from "../controllers/user.controller.js";

import {validateToken} from "../middlewares/validationToken.js";

const route = express.Router();

route.post("/register", registerUser);

route.post("/login", loginUser);

route.get("/current", validateToken, currentUser);
route.get("/currentUser", validateToken, currentUser);

route.get("/allUsers", async (req, res) => {
  try {
    const allUsers = await User.find();

    res.status(200).json({
      message: "Successfully fetched all users!",
      users: allUsers,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default route;