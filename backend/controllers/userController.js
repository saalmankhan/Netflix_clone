import { User } from "../models/userModel.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Please Fill all fields",
        success: false,
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    const token = jwt.sign(
      { userId: user._id }, // payload
      process.env.JWT_SECRET, // secret
      { expiresIn: "7d" }, // expiry
    );

    return res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({
        message: `Welcome back ${user.fullname}`,
        user,
        success: true,
      });
  } catch (error) {
    console.log(error);
  }
};

export const Register = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    if (!fullname || !email || !password) {
      return res.status(401).json({
        message: "Please fill all fields",
        success: false,
      });
    }

    const existUser = await User.findOne({ email });
    if (existUser) {
      return res.status(401).json({
        message: "Email already exist!",
        success: false,
      });
    }

    const hashPassword = await bcryptjs.hash(password, 10);

    await User.create({
      fullname,
      email,
      password: hashPassword,
    });

    return res.status(201).json({
      message: "Account created succesfully!",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server Error",
      success: false,
    });
  }
};

export const Logout = async (req, res) => {
  try {
    return res
      .status(200)
      .cookie("token", "", {
        httpOnly: true,
        expiresIn: new Date(0),
      })
      .json({
        message: "Logout successfully...",
        success: true,
      });
  } catch (error) {}
};
