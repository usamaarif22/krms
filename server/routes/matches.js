import express from "express";

import catchResponse from "../utils/catch-response";
import { ListMatches } from "../controllers/matches";
import GetMatch from "../controllers/matches/get-match";
import CompleteMatch from "../controllers/matches/complete-match";

const router = express.Router();

router.get("/", async (req, res) => {
  const {
    query: { drawId, status },
  } = req;
  try {
    const { matches } = await ListMatches({ drawId, status });
    res.status(200).send({ matches });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

router.get("/:id", async (req, res) => {
  const {
    params: { id: matchId },
  } = req;
  try {
    const { match } = await GetMatch({ matchId });
    res.status(200).send({ match });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

router.put("/", async (req, res) => {
  const {
    body: { 
      playerId, 
      winner, 
      matchId, 
      looseScore, 
      winnerScore 
    },
  } = req;
  try {
    const { match } = await CompleteMatch({ 
      matchId, 
      playerId, 
      winner, 
      looseScore, 
      winnerScore 
    });
    res.status(200).send({ match });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

export default router;
