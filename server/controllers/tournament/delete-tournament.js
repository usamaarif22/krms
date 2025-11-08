import { throwError } from "../../utils/error-msg";
import Tournaments from "../../models/tournament";

const DeleteTournament = async ({ id }) => {
  if (!id) throw throwError("Please Provide Player Id.", 400);
  await Tournaments.deleteOne({ _id: id });
  return {
    message: "Tournament Delete Successfully!",
  };
};

export default DeleteTournament;
