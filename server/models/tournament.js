import mongoose, { Schema } from "mongoose";

const schema = new Schema(
  {
    name: { type: String },
    fightStyle: { type: String },
    genders: { type: String },
    tournament_levl: { type: String, default: "FEDERATION" },
  },
  {
    timestamps: true,
  }
);

const Tournaments = mongoose.model("tournaments", schema, "tournaments");

export default Tournaments;
