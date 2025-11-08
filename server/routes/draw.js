import express from "express";

import catchResponse from "../utils/catch-response";
import {
  AddDrawPlayer,
  AddDraws,
  CompleteDraw,
  DeleteDrawPlayer,
  GetDrawDetail,
  ListDraw,
} from "../controllers/draw";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      body: { tournamentId, noOfPlayer, weight, gender, fightStyle },
    } = req;
    const { message } = await AddDraws({
      tournamentId,
      noOfPlayer,
      weight,
      gender,
      fightStyle,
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
    query: { search, tournamentId },
  } = req;
  try {
    const { draws } = await ListDraw({ search, tournamentId });
    res.status(200).send({ draws });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

router.get("/:id", async (req, res) => {
  const {
    params: { id: drawId },
  } = req;
  try {
    const { draw } = await GetDrawDetail({ drawId });
    res.status(200).send({ draw });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

router.post("/add-player", async (req, res) => {
  try {
    const {
      body: { drawId, playerName, playerId },
    } = req;
    const { message } = await AddDrawPlayer({
      drawId,
      playerName,
      playerId,
    });
    res.status(200).send({ message });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

router.post("/delete-player", async (req, res) => {
  try {
    const {
      body: { drawId, playerId },
    } = req;
    const { message } = await DeleteDrawPlayer({
      drawId,
      playerId,
    });
    res.status(200).send({ message });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

router.put("/complete/:id", async (req, res) => {
  try {
    const {
      params: { id: drawId },
    } = req;
    const { message } = await CompleteDraw({ drawId });
    res.status(200).send({ message });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

export default router;
