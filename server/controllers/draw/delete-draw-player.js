
import Draws from "../../models/draw";
import { throwError } from "../../utils/error-msg";

const DeleteDrawPlayer = async ({ drawId, playerId }) => {
  if (!drawId || !playerId) {
    throw throwError("Please Provide Complete Information.", 400);
  }
  await Draws.updateOne(
    { _id: drawId },
    {
      $pull: {
        players: {
          _id: playerId,
        },
      },
    }
  );
  return {
    message: "Player Added in Draw",
  };
};

export default DeleteDrawPlayer;
