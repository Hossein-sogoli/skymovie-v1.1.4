import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();

  try {
    await dbConnect();
    const movies = await Movie.find({}).sort({ id: 1 }).lean();
    return res.status(200).json({ success: true, data: movies });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}