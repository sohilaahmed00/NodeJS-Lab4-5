import express from "express";
import { connection } from "./Database/DB_Connection.js";
import userRoutes from "./Modules/Users/user.routes.js";
import postRoutes from "./Modules/Posts/post.routes.js";
import commentRoutes from "./Modules/Comments/comment.routes.js";
import { globalError } from "./Middleware/globalError.js";

const app = express();

app.use(express.json());

connection;

app.use(userRoutes);
app.use(postRoutes);
app.use(commentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// global error middleware
app.use(globalError);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});