import express from "express";
import { login, register, verifyAccount } from "./user.controller.js";
import { validation } from "../../Middleware/validation.js";
import { signInSchema, signUpSchema } from "../../Validation/user.validation.js";

const userRoutes = express.Router();

userRoutes.post("/register", validation(signUpSchema), register);
userRoutes.post("/login", validation(signInSchema), login);
userRoutes.get("/verify/:token", verifyAccount);

export default userRoutes;