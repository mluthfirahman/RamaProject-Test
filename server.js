import express from "express";
import cors from "cors";
import { getComments, addComment } from "./database.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/comments", async (req, res) => {
  const comments = await getComments();
  res.json(comments);
});

app.post("/api/comments", async (req, res) => {
  const { name, email, comment } = req.body;
  if (!name || !email || !comment) {
    return res.status(400).json({ error: "All fields required" });
  }
  const newComment = await addComment({ name, email, comment });
  res.json(newComment);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));