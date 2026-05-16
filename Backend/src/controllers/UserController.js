import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";
dotenv.config();

// DEMO MODE: In-memory store if DB is blocked
const demoUsers = [];

export const registerUser = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    if (mongoose.connection.readyState !== 1) {
        console.log("!!! RUNNING IN DEMO MODE (Database Blocked) !!!");
        const existing = demoUsers.find(u => u.email === email);
        if (existing) return res.status(400).json({ message: "Email already registered (Demo)" });
        
        const hashed = await bcrypt.hash(password, 10);
        demoUsers.push({ name, email, mobile, password: hashed, _id: Date.now().toString() });
        return res.status(201).json({ message: "User Registered Successfully (Demo Mode)" });
    }
    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }
    const hashed = await bcrypt.hash(password, 10);

    const user = new User({ name, email, mobile, password: hashed });
    await user.save();

    res.status(201).json({ message: "User Registered Successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (mongoose.connection.readyState !== 1) {
        const user = demoUsers.find(u => u.email === email);
        if (!user) return res.status(400).json({ message: "User not exists (Demo)" });
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid Password (Demo)" });

        const accessToken = generateAccessToken(user._id);
        const refreshToken = generateRefreshToken(user._id);
        res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: false, sameSite: "Lax", maxAge: 24 * 60 * 60 * 1000 });
        return res.status(200).json({ message: "Login Successful (Demo Mode)", accessToken });
    }
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not exists" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password" });
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
      maxAge: 1 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      message: "Login Successfull",
      accessToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

export const getUserDetails = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Access Token missing" });
    }
    const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
    
    let user;
    if (mongoose.connection.readyState !== 1) {
        user = demoUsers.find(u => u._id === decoded.userId);
    } else {
        user = await User.findOne({ _id: decoded.userId });
    }
    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }
    res.status(200).json(user);
  } catch (error) {
    return res
      .status(403)
      .json({ message: "Invalid or expired access token", error: error.message });
  }
};
export const refreshAccessToken = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken)
      return res.status(401).json({ message: "Refresh token missing" });

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const user = await User.findById(decoded.userId);

    const newAccessToken = generateAccessToken(user._id);
    res.status(200).json({ accessToken: newAccessToken });
  } catch (error) {
    return res
      .status(403)
      .json({ message: "Invalid or expired refresh token", error: error.message });
  }
};

// LOGOUT
export const logout = async (req, res) => {
  try {
    res.clearCookie("refreshToken");
    res.status(200).json({ message: "Logout Successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};
