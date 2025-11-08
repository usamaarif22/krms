import { Types } from "mongoose";

import Draws from "../../models/draw";
import { throwError } from "../../utils/error-msg";
import moment from "moment";

const AddDrawPlayer = async ({ drawId, playerName, playerId }) => {
  if (!drawId || !playerName) {
    throw throwError("Please Provide Complete Information.", 400);
  }
  await Draws.updateOne(
    { _id: drawId },
    {
      $push: {
        players: {
          _id: new Types.ObjectId().toHexString(),
          name: playerName,
          playerId,
          status: "PENDING",
          date: moment().toISOString(),
        },
      },
    }
  );
  return {
    message: "Player Added in Draw",
  };
};

export default AddDrawPlayer;
