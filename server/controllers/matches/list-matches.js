import { extend } from "lodash";
import Matches from "../../models/match";

const ListMatches = async ({ drawId, status }) => {
  const filter = {};

  if(drawId) {
    extend(filter, {
      drawId
    })
  }

  if(status) {
    extend(filter, {
      status
    })
  }

  const matches = await Matches.aggregate([
    {
      $match: filter
    },
    {
      $lookup: {
        from: "draws",
        localField: "drawId",
        foreignField: "_id",
        as: "draw"
      }
    },
    {
      $unwind: "$draw"
    }
  ]);
  return {
    matches,
  };
};

export default ListMatches;
