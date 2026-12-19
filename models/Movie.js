import mongoose from "mongoose";

const MovieSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    img: String,
    genreOne: String,
    genreTwo: String,
    category: String,
    country: String,
    time: Number,
    score: { type: mongoose.Schema.Types.Mixed }, // عدد یا "*"
    scoreNumeric: Number, // کمکی برای مرتب‌سازی
    summary: String,
    ageRating: String,
    mood: [String],
  },
  { timestamps: true, id: false }
);

export default mongoose.models.Movie || mongoose.model("Movie", MovieSchema);