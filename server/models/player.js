import mongoose from "mongoose";
import { ref } from "yup";

const { Schema } = mongoose;

const playerSchema = new Schema(
  {
    _id: { type: String },

    // Existing fields
    name: { type: String },
    weight: { type: String },
    winMatches: { type: Number, default: 0 },
    totalMatches: { type: Number, default: 0 },
    tournamentPlayed: { type: Number, default: 0 },
    medals: { type: Array },
    department: { type: String },
    team: { type: String },
    age: { type: Number },
    height: { type: Number },
    pkfId: { type: String, unique: true }, // unique PKF Id
    userId: { type: String },
    imageUrl: { type: String },

    // New fields from Excel
    enrolledAt: { type: String },
    registrationNo: { type: String },
    fatherName: { type: String },
    dateOfBirth: { type: String },
    cnic: { type: String }, // CNIC / B.Form No
    email: { type: String },
    address: { type: String },
    mobileNumber: { type: String },
    whatsappNumber: { type: String },
    academicQualification: { type: String },
    city: { type: String },
    district: { type: String },
    province: { type: String },
    country: { type: String },
    bloodGroup: { type: String },
    gender: { type: String },
    clubName: { type: String },
    chiefInstructorName: { type: String },

    // New field: tournaments played
    tournaments: [
      {
        tournamentId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Tournament",
        },
        weight: { type: String },
        fightStyle: [{ type: String }],
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Player", playerSchema);
