import Matches from "../../models/match";

const CompleteMatch = async ({
  matchId,
  winner,
  playerId,
  looseScore,
  winnerScore,
}) => {
  await Matches.updateOne(
    {
      _id: matchId,
    },
    {
      $set: {
        winner,
        winnerId: playerId,
        status: "COMPLETED",
        looseScore,
        winnerScore,
      },
    }
  );

  return {
    message: "Match Completed Successfully",
  };
};

export default CompleteMatch;
