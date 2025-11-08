import { throwError } from "../../utils/error-msg";
import Player from "../../models/player";
import Users from "../../models/user";

const DeletePlayer = async ({ id }) => {
  if (!id) throw throwError("Please Provide Player Id.", 400);
  await Player.deleteOne({ _id: id });
  await Users.deleteOne({ _id: id })
  return {
    message: "Player Delete Successfully!",
  };
};

export default DeletePlayer;
