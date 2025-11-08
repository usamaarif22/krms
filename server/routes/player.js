import express from "express";

import catchResponse from "../utils/catch-response";
import { AddPlayer, DeletePlayer, ListPlayer } from "../controllers/player";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      body: { name, email, playerId, gender, password, team, department },
    } = req;
    const { message } = await AddPlayer({
      name,
      email,
      playerId,
      gender,
      password,
      team,
      department,
    });
    res.status(200).send({ message });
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
    const { players } = await ListPlayer({ search });
    res.status(200).send({ players });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});
router.delete("/:id", async (req, res) => {
  const {
    params: { id }
  } = req;
  try {
    const { message } = await DeletePlayer({ id });
    res.status(200).send({ message });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

export default router;
