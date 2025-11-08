import { extend } from "lodash";
import Player from "../../models/player";

const ListPlayer = async ({ search }) => {
  const filter = {};
  if (search) {
    extend(filter, {
      $or: [
        {
          name: { $regex: `.*${search}.*` },
        },
        {
          pkfId: { $regex: `.*${search}.*` },
        },
      ],
    });
  }

  const players = await Player.aggregate([
    {
      $match: filter,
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

export default ListPlayer;
