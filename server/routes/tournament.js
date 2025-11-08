import express from "express";
import multer from "multer";

import catchResponse from "../utils/catch-response";
import {
  AddTournament,
  ListTournament,
  DeleteTournament,
} from "../controllers/tournament";

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const result = await AddTournament(req);
    res.status(200).send(result);
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

router.get("/", async (req, res) => {
  const {
    query: { search },
  } = req;
  try {
    const { tournaments } = await ListTournament({ search });
    res.status(200).send({ tournaments });
  } catch (err) {
    console.log(err);

    await catchResponse({
      res,
      err,
    });
  }
});

router.delete("/:id", async (req, res) => {
  const {
    params: { id },
  } = req;
  try {
    const { message } = await DeleteTournament({ id });
    res.status(200).send({ message });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

export default router;
