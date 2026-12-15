import mongoose from "mongoose";
const preferenceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: "Group", required: true },
  genres: [{ type: String }], languages: [{ type: String }],
  budget: { type: Number, min: 0, default: null },
  location: { type: String, default: "" }, preferredTime: { type: String, default: "" }
}, { timestamps: true });
preferenceSchema.index({ userId: 1, groupId: 1 }, { unique: true });
export default mongoose.model("Preference", preferenceSchema);
