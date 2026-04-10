import express from "express";
import { verifyToken } from "../../Middleware/verifyToken.js";
import { validation } from "../../Middleware/validation.js";
import { createPostSchema, updatePostSchema } from "../../Validation/post.validation.js";
import {
  createPost,
  deletePost,
  getMyPosts,
  getSinglePost,
  updatePost
} from "./post.controller.js";

const postRoutes = express.Router();

postRoutes.use(verifyToken);

postRoutes.get("/posts", getMyPosts);
postRoutes.get("/posts/:id", getSinglePost);
postRoutes.post("/posts", validation(createPostSchema), createPost);
postRoutes.put("/posts/:id", validation(updatePostSchema), updatePost);
postRoutes.delete("/posts/:id", deletePost);

export default postRoutes;