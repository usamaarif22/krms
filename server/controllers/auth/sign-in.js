import User from "../../models/user.js";
import { generateToken } from "../../middleware/auth.js";
import { throwError } from "../../utils/error-msg.js";

const SignIn = async ({ password, email }) => {
  if (!password || !email) {
    throw throwError("Email and Password are required.", 400);
  }

  // Check if user exists
  const user = await User.findOne({ email });
  if (!user) {
    throw throwError("Invalid email or password.", 401);
  }

  // Validate password
  const isMatch = await user.validatePassword(password);
  if (!isMatch) {
    throw throwError("Invalid email or password.", 401);
  }

  // Generate token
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
    message: "SignIn Successfully!",
  };
};

export default SignIn;
