import { commentModel } from "../../Database/Models/comment.model.js";
import { postModel } from "../../Database/Models/post.model.js";
import { AppError } from "../../utils/AppError.js";
import { handleError } from "../../Middleware/handleError.js";

export const createComment = handleError(async (req, res, next) => {
  const foundPost = await postModel.findById(req.body.post);
  if (!foundPost) {
    return next(new AppError("Post not found", 404));
  }

  const comment = await commentModel.create({
    content: req.body.content,
    user: req.user._id,
    post: req.body.post
  });

  res.status(201).json({ message: "Comment created", data: comment });
});

export const getMyComments = handleError(async (req, res) => {
  const comments = await commentModel.find({ user: req.user._id })
    .populate("user", "name email")
    .populate("post", "title");

  res.json({ message: "My comments", data: comments });
});

export const updateComment = handleError(async (req, res, next) => {
  const comment = await commentModel.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { content: req.body.content },
    { new: true, runValidators: true }
  );

  if (!comment) {
    return next(new AppError("Comment not found or not yours", 404));
  }

  res.json({ message: "Comment updated", data: comment });
});

export const deleteComment = handleError(async (req, res, next) => {
  const comment = await commentModel.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!comment) {
    return next(new AppError("Comment not found or not yours", 404));
  }

  res.json({ message: "Comment deleted" });
});