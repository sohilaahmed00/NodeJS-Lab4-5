import express from "express";
import { verifyToken } from "../../Middleware/verifyToken.js";
import { validation } from "../../Middleware/validation.js";
import {
  createCommentSchema,
  updateCommentSchema
} from "../../Validation/comment.validation.js";
import {
  createComment,
  deleteComment,
  getMyComments,
  updateComment
} from "./comment.controller.js";

const commentRoutes = express.Router();

commentRoutes.use(verifyToken);

commentRoutes.get("/comments", getMyComments);
commentRoutes.post("/comments", validation(createCommentSchema), createComment);
commentRoutes.put("/comments/:id", validation(updateCommentSchema), updateComment);
commentRoutes.delete("/comments/:id", deleteComment);

export default commentRoutes;