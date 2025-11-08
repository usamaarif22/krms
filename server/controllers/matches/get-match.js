import Matches from "../../models/match";
import Player from "../../models/player";

const GetMatch = async ({ matchId }) => {

  const match = await Matches.findOne({ _id: matchId });

  const playersId = match.players.map((item)=>item.playerId);

  const players = await Player.find({
    _id: { $in: playersId }
  })

  return {
    match: players,
  };
};

export default GetMatch;
