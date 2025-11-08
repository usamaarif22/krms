import "dotenv/config";
import express from "express";
import multer from "multer";
import path from "path";

import Database from "./config/database.js";
import Middleware from "./middleware/index.js";
import router from "./routes/index.js";
import Player from "./models/player.js";

const app = express();

Database();
Middleware(app);
app.use("/v1", router);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});

const upload = multer({ storage });

app.use(express.static("public"));

app.post("/upload/:id", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).send("No file uploaded.");
  }
  const { id: playerId } = req.params;
  const imageUrl = req.file.filename;

  await Player.updateOne({ _id: playerId }, { $set: { imageUrl } });

  res.send(imageUrl);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Running at http://localhost:${PORT}`);
});

export default app;
