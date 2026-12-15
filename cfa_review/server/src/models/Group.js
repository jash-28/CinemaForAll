import mongoose from "mongoose";
const groupSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, default: "", maxlength: 500 },
  location: { type: String, required: true, trim: true },
  movieDate: { type: String, required: true },
  budget: { type: Number, required: true, min: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  inviteCode: { type: String, unique: true, required: true }
}, { timestamps: true });
groupSchema.index({ members: 1 });
export default mongoose.model("Group", groupSchema);
