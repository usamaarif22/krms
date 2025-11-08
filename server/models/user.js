import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";

const schema = new Schema(
  {
    name: { type: String },
    password: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String },
    cnic: { type: String, unique: true },
    gender: {
      type: String,
      enum: ["MALE", "FEMALE", "OTHER"],
    },
    address: { type: String },
    role: {
      type: String,
      enum: ["FEDERATION_ADMIN", "PROVINCE_ADMIN", "DISTRICT_ADMIN", "USER"],
      default: "USER",
    },
  },
  {
    timestamps: true,
  }
);

schema.pre("save", function (next) {
  if (!this.isModified("password")) return next();
  this.password = bcrypt.hashSync(this.password, 10);
  next();
});

schema.methods.validatePassword = function (candidatePassword) {
  return bcrypt.compareSync(candidatePassword, this.password);
};

const Users = mongoose.model("users", schema, "users");

export default Users;
