import { Types } from "mongoose";

import Draws from "../../models/draw";
import { throwError } from "../../utils/error-msg";

const AddDraws = async ({
  tournamentId,
  noOfPlayer,
  weight,
  gender,
  fightStyle,
}) => {
  if (!tournamentId || !weight || !noOfPlayer) {
    throw throwError("Please Provide Complete Information.", 400);
  }
  const isExist = await Draws.findOne({ tournamentId, weight });
  if(isExist) {
    throw throwError("Draw Already Exist", 400);
  }
  await Draws.create({
    _id: new Types.ObjectId().toHexString(),
    noOfPlayer,
    weight,
    tournamentId,
    gender,
    fightStyle,
  });
  return {
    message: "Draw Created Successfully!",
  };
};

export default AddDraws;
