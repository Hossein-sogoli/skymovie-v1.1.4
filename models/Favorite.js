import mongoose from "mongoose";

const FavoriteSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    title: String,
    img: String,
    genre: String,
  },
  { timestamps: true, id: false }
);

export default mongoose.models.Favorite || mongoose.model("Favorite", FavoriteSchema);