import mongoose, { Schema } from 'mongoose';

const schema = new Schema({
  _id: { type: String },
  players: { type: Array },
  drawId: { type: String },
  fixture: { type: Number },
  status: { type: String },
  winner: { type: String },
  winnerId: { type: String },
  looseScore: { type: Number },
  winnerScore: { type: Number }
}, {
  timestamps: true
})

const Matches = mongoose.model('matches', schema, 'matches');

export default Matches;
