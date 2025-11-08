import express from "express";

import catchResponse from "../utils/catch-response";
import { GetRecords } from "../controllers/record";

const router = express.Router();

router.get("/:id", async (req, res) => {
  const {
    params: {
      id: playerId
    }
  } = req;
  try {
    const { records, id } = await GetRecords({ playerId });
    res.status(200).send({ records, playerId: id });
  } catch (err) {
    await catchResponse({
      res,
      err,
    });
  }
});

export default router;
