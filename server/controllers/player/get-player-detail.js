import Player from "../../models/player";

const GetPlayerDetail = async ({ playerId }) => {

  const players = await Player.aggregate([
    {
      $match: { _id: playerId },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },
    {
      $unwind: "$user"
    }
  ]);
  return {
    players,
  };
};

export default GetPlayerDetail;
