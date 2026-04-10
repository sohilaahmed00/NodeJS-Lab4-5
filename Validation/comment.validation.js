import Joi from "joi";

export const createCommentSchema = Joi.object({
  content: Joi.string().min(1).required(),
  post: Joi.string().length(24).hex().required()
});

export const updateCommentSchema = Joi.object({
  content: Joi.string().min(1).required()
});