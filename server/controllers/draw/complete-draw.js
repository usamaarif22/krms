import { Types } from "mongoose";
import Draws from "../../models/draw";
import Matches from "../../models/match";
import { throwError } from "../../utils/error-msg";
import { compact } from "lodash";
import Player from "../../models/player";

const CompleteDraw = async ({ drawId }) => {
  if (!drawId) {
    throw throwError("Please Provide Complete Information.", 400);
  }
  await Draws.updateOne({ _id: drawId }, { $set: { status: "ACTIVE" } });
  const allPlayers = await Draws.findOne({ _id: drawId });
  let { players } = allPlayers;
  const shuffledPlayers = players
    ?.sort(() => 0.5 - Math.random())
    ?.map(({ playerId, name }) => ({ playerId, name }));
  for (let i = 0; i < players.length; i++) {
    const first = shuffledPlayers.pop();
    const second = shuffledPlayers.pop();
    let players = compact([first, second]);
    if (players.length === 2) {
      await Matches.create({
        _id: new Types.ObjectId().toHexString(),
        players,
        drawId,
        status: "PENDING",
      });
    }
  }
  const playerIds = allPlayers?.players.map((item) => item.playerId);
  for (let _id of playerIds) {
    await Player.updateOne({ _id }, { $inc: { totalMatches: 1 } });
  }
  return {
    message: "Draw Completed Successfully",
  };
};

export default CompleteDraw;
