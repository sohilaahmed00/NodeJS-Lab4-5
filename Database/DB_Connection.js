import mongoose from "mongoose";

export const connection = mongoose
  .connect("mongodb://db:27017/nodejs_lab3")
  .then(() => {
    console.log("Database connected");
  })
  .catch((err) => {
    console.log("Database connection error:", err);
  });