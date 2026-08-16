import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
// @decs Register User
// @route Post /api/user/register
// @acces Public
const registerUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    // Check if all fields are provided
    if (!userName || !email || !password) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }
    
    // Check if user already exists
    const userExists = await User.findOne({ email });
    
    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }
    
    console.log(userName, email, password);
    const hashPassword = await bcrypt.hash(password, 10);
    console.log(hashPassword);

    // Create new user
    const user = await User.create({
      userName,
      email,
      password: hashPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc Login User
// @route POST /api/user/login
// @access Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Check if all fields are provided
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password",
      });
    }
    
    // Check if user exists
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // Compare password
    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }
    
    // Generate JWT Token
    const accessToken = jwt.sign(
      {
        id: user._id,
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: "1h",
      },
    );

    // Send response
    res.status(200).json({
      message: "Login successful",
      token: accessToken,
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc Current User
// @route GET /api/user/current
// @access Private
const currentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Current user fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export { registerUser, loginUser, currentUser };
