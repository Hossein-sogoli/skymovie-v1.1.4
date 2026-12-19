import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";
import Favorite from "@/models/Favorite";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();

  const id = Number(req.query.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  try {
    await dbConnect();
    let movie = await Movie.findOne({ id }).lean();
    if (!movie) movie = await Favorite.findOne({ id }).lean();

    if (!movie) return res.status(404).json({ error: "Not found" });
    return res.status(200).json({ success: true, data: movie });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}