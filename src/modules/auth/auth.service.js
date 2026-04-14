import { userModel } from "../../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendEmail } from "../../common/Email/sendEmail.js";
import {
  generateBothToken,
  generateAccessToken,
} from "../../common/middleware/auth.js";
import env from "../../../config/env.service.js";
import client from "../../database/redis.connection.js";

export const signup = async (req, res) => {
  let { name, email, password, confirmPassword, shareProfileName } = req.body;
  let emailCheck = await userModel.findOne({ email });
  if (emailCheck) {
    return res.status(400).json({ message: "User already exists" });
  }
  if (password !== confirmPassword) {
    return res
      .status(400)
      .json({ message: "Password and confirm password does not match" });
  }
  const profileNameCheck = await userModel.findOne({ shareProfileName });
  if (profileNameCheck) {
    return res.status(400).json({ message: "Profile name already exists" });
  }
  let image = "";
  if (req.file) {
    image = `${env.baseUrl}/uploads/${req.file.filename}`;
  }
  console.log(env.saltRound, "salt");

  let hashedPassword = await bcrypt.hash(password, Number(env.saltRound));
  // let otp = Math.floor(100000 + Math.random() * 10000);
  let token = jwt.sign({ email }, "sara7aUser", { expiresIn: "5m" });
  let link = `<button><a href="${env.baseUrl}/auth/verify-account?token=${token}">Verify</a></button>`;
  sendEmail(email, "Verify your email", "verify", link);
  let newUser = await userModel.create({
    name,
    email,
    password: hashedPassword,
    shareProfileName,
    image,
  });
  // sendEmail(email, "Verify your email", `Your otp is ${otp}`);
  return res
    .status(200)
    .json({ message: "User created successfully", newUser });
};

export const login = async (req, res) => {
  let { email, password } = req.body;
  let user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  if (user.isVerified === false) {
    return res.status(400).json({ message: "User not verified" });
  }
  let isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid password" });
  }

  let { accessToken, refreshToken } = generateBothToken(user);
  return res
    .status(200)
    .json({ message: "Login successful", accessToken, refreshToken });
};

export const generateNewAccessToken = async (req, res) => {
  let id = req.user.id;
  let user = await userModel.findById(id);
  let { accessToken } = generateAccessToken(user);
  return res
    .status(200)
    .json({ message: "Token generated successfully", accessToken });
};
export const verifyAccount = async (req, res) => {
  // let { otp, email } = req.body;
  let { token } = req.query;
  let decoded = jwt.verify(token, env.userSignature);
  console.log(decoded.email);

  let user = await userModel.findOne({ email: decoded.email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  user.isVerified = true;
  await user.save();
  return res.json({ message: "Account verified successfully" });

  // let { email } = req.body;
  // let user = await userModel.findOne({ email });
  // if (!user) {
  //   return res.status(400).json({ message: "User not found" });
  // }
  // if (user.isVerified) {
  //   return res.status(400).json({ message: "User already verified" });
  // }
  // if (user.otp !== otp) {
  //   return res.status(400).json({ message: "Invalid otp" });
  // }
  // await userModel.findByIdAndUpdate(
  //   user._id,
  //   { isVerified: true, otp: null },

  //   { new: true },
  // );
};

export const forgetPassword = async (req, res) => {
  let { email } = req.body;
  let user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  let otp = Math.floor(100000 + Math.random() * 10000);
  await client.set(`${user._id}:otp`, `${otp}`, { EX: 300 });
  // sendEmail(email, "Reset your password", `Your otp is ${otp}`);
  // user.otp = otp;
  // await user.save();
  return res.status(200).json({ message: "Otp sent successfully" });
};

export const resetPassword = async (req, res) => {
  let { email, otp, password, confirmPassword } = req.body;
  let user = await userModel.findOne({ email });
  const cachedOtp = await client.get(`${user._id}:otp`);
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  if (cachedOtp !== otp) {
    return res.status(400).json({ message: "Invalid otp" });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Password does not match" });
  }
  let hashedPassword = await bcrypt.hash(password, 10);
  user.password = hashedPassword;
  // user.otp = null;
  await user.save();
  return res.status(200).json({ message: "Password reset successfully" });
};
