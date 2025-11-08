import express from "express";

import auth from "./auth.js";
import player from "./player.js";
import tournament from "./tournament.js";
import draw from "./draw.js";
import matches from "./matches.js";
import record from "./record.js";

import { authenticateAuthToken } from "../middleware/auth.js";

const router = express.Router();

router.use("/auth", auth);
router.use("/player", authenticateAuthToken, player);
router.use("/tournament", authenticateAuthToken, tournament);
router.use("/draw", authenticateAuthToken, draw);
router.use("/matches", authenticateAuthToken, matches);
router.use("/record", authenticateAuthToken, record);

export default router;
