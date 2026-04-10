import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { userModel } from "../../Database/Models/user.model.js";
import { AppError } from "../../utils/AppError.js";
import { handleError } from "../../Middleware/handleError.js";
import { sendEmail } from "../../Email/email.js";
export const register = handleError(async (req, res, next) => {
  const { name, email, password } = req.body;

  const existingUser = await userModel.findOne({ email });
  if (existingUser) {
    return next(new AppError("Email already exists", 409));
  }

  const hashedPassword = await bcrypt.hash(password, 8);

  const user = await userModel.create({
    name,
    email,
    password: hashedPassword
  });

  const emailToken = jwt.sign({ email }, "emailKey");

  try {
    await sendEmail(email, emailToken);
  } catch (err) {
    console.log("Email failed:", err.message);
  }

  res.status(201).json({
    message: "User registered successfully",
    data: user
  });
});
export const login = handleError(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });
  if (!user) {
    return next(new AppError("Invalid email or password", 401));
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return next(new AppError("Invalid email or password", 401));
  }

  // if (!user.isConfirmed) {
  //   return next(new AppError("Please verify your email first", 400));
  // }

  const token = jwt.sign(
    { _id: user._id, email: user.email },
    "iti",
    { expiresIn: "1d" }
  );

  res.json({
    message: "Login successful",
    token
  });
});

export const verifyAccount = handleError(async (req, res, next) => {
  const { token } = req.params;

  jwt.verify(token, "emailKey", async (err, decoded) => {
    if (err) {
      return next(new AppError("Invalid verification token", 400));
    }

    await userModel.findOneAndUpdate(
      { email: decoded.email },
      { isConfirmed: true }
    );

    res.json({ message: "Account verified successfully" });
  });
});