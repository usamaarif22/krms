import { Types } from "mongoose";

import { throwError } from "../../utils/error-msg";
import Player from "../../models/player";
import Users from "../../models/user";

const AddPlayer = async ({ 
  name, 
  email, 
  playerId, 
  gender, 
  department, 
  team, 
  password 
}) => {
  if (
    !name || 
    !email || 
    !gender || 
    !password
    ) {
    throw throwError("Please Provide Complete Information.", 400);
  }
  const isExist = await Player.findOne({ 
    $or: [
      {
        pkfId: playerId
      }, 
      {
        name
      }
    ]
   });
  if(isExist) {
    throw throwError("Player Already Exist with Same PKF Id or Name", 400);
  }
  const id = new Types.ObjectId().toHexString()
  await Users.create({
    _id: id,
    firstName: name,
    email,
    password,
    gender,
  })
  await Player.create({
    _id: new Types.ObjectId().toHexString(),
    name,
    department,
    team,
    pkfId: playerId,
    userId: id
  });
  return {
    message: "Player Created Successfully!",
  };
};

export default AddPlayer;
