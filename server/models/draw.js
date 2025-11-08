import mongoose, { Schema } from "mongoose";

const schema = new Schema(
  {
    _id: { type: String },
    tournamentId: { type: String },
    noOfPlayer: { type: Number },
    weight: { type: String },
    matches: { type: Number },
    players: [
      {
        _id: String,
        name: String,
        status: String,
        date: Date,
      },
    ],
    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "COMPLETED"],
      default: "PENDING",
    },
  },
  {
    timestamps: true,
    strict: false,
  }
);

const Draws = mongoose.model("draws", schema, "draws");

export default Draws;
