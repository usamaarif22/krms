import User from "../../models/user.js";
import { throwError } from "../../utils/error-msg.js";
import { generateToken } from "../../middleware/auth.js";

const SignUp = async ({
  name,
  email,
  phone,
  cnic,
  gender,
  address,
  role,
  password,
}) => {
  if (
    !name ||
    !email ||
    !password ||
    !phone ||
    !cnic ||
    !role ||
    !gender ||
    !address
  ) {
    throw throwError("Please provide complete information.", 400);
  }

  // Check if email exists
  let user = await User.findOne({ email });
  if (user) {
    throw throwError("This email already exists.", 409);
  }

  // Check if CNIC exists
  user = await User.findOne({ cnic });
  if (user) {
    throw throwError("This CNIC already exists.", 409);
  }

  // Create new user (password hashed in pre-save hook)
  user = new User({
    name,
    email,
    phone,
    cnic,
    address,
    gender,
    role,
    password,
  });

  await user.save();

  // Generate JWT token
  const token = generateToken(user);

  return {
    token,
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      cnic: user.cnic,
      phone: user.phone,
      address: user.address,
      gender: user.gender,
    },
    message: "SignUp Successfully!",
  };
};

export default SignUp;
