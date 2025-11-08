import Draws from "../../models/draw";

const GetDrawDetail = async ({ drawId }) => {
  const draw = await Draws.aggregate([
    {
      $match: { _id: drawId }
    },
    {
      $lookup: {
        from: "matches",
        localField: "_id",
        foreignField: "drawId",
        as: "matches"
      }
    },
    {
      $lookup: {
        from: "tournaments",
        localField: "tournamentId",
        foreignField: "_id",
        as: "tournament"
      }
    },
    {
      $unwind: "$tournament"
    }
  ])
  return {
    draw: draw[0] || {},
  };
};

export default GetDrawDetail;