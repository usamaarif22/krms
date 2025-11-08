import Matches from "../../models/match";
import Player from "../../models/player";

const GetRecords = async ({ playerId }) => {
  const user = await Player.findOne({ userId: playerId });
  const records = await Matches.aggregate([
    { 
      $match: { "players.playerId": user?._id }
    },
    {
      $lookup: {
        from: "draws",
        localField: "drawId",
        foreignField: "_id",
        as: "draw",
      },
    },
    {
      $unwind: "$draw",
    },
    {
      $lookup: {
        from: "tournaments",
        localField: "draw.tournamentId",
        foreignField: "_id",
        as: "tournament",
      },
    },
    {
      $unwind: "$tournament",
    },
  ]);

  return {
    records,
    id: user?.id
  };
};

export default GetRecords;
