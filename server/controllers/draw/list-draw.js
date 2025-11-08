import { extend } from "lodash";
import Draws from "../../models/draw";
import { throwError } from "../../utils/error-msg";

const ListDraw = async ({ tournamentId, search }) => {
  if(!tournamentId) {
    throw throwError("Please Provide tournament ID.", 400);
  }
  const filter = { tournamentId };
  if (search) {
    extend(filter, {
      weight: { $regex: `.*${search}.*` },
    });
  }

  const draws = await Draws.find(filter);
  return {
    draws,
  };
};

export default ListDraw;
