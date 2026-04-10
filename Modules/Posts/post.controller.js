import { postModel } from "../../Database/Models/post.model.js";
import { AppError } from "../../utils/AppError.js";
import { handleError } from "../../Middleware/handleError.js";

export const createPost = handleError(async (req, res) => {
  const post = await postModel.create({
    title: req.body.title,
    content: req.body.content,
    user: req.user._id
  });

  res.status(201).json({ message: "Post created", data: post });
});

export const getMyPosts = handleError(async (req, res) => {
  const posts = await postModel.find({ user: req.user._id }).populate("user", "name email");
  res.json({ message: "My posts", data: posts });
});

export const getSinglePost = handleError(async (req, res, next) => {
  const post = await postModel.findOne({
    _id: req.params.id,
    user: req.user._id
  }).populate("user", "name email");

  if (!post) {
    return next(new AppError("Post not found", 404));
  }

  res.json({ message: "Single post", data: post });
});

export const updatePost = handleError(async (req, res, next) => {
  const post = await postModel.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!post) {
    return next(new AppError("Post not found or not yours", 404));
  }

  res.json({ message: "Post updated", data: post });
});

export const deletePost = handleError(async (req, res, next) => {
  const post = await postModel.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!post) {
    return next(new AppError("Post not found or not yours", 404));
  }

  res.json({ message: "Post deleted" });
});