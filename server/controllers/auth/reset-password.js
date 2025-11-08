import User from '../../models/user';
import { throwError } from "../../utils/error-msg";

const ResetPassword = async ({ userId, password }) => {
  if (!password) throw throwError('Please Provide Password.', 400);
  try {
    const user = await User.findOne({ _id: userId });
    if (user) {
      user.password = password;
      await user.save();
    }

    return {
      message: 'Password Updated Successfully!'
    };
  } catch (error) {
    throw new Error({
      error: error.message
    });
  }
};

export default ResetPassword;
