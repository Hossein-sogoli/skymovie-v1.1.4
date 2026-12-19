import dbConnect from "@/lib/mongodb";
import Favorite from "@/models/Favorite";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();

  try {
    await dbConnect();
    const favorites = await Favorite.find({}).sort({ id: 1 }).lean();
    return res.status(200).json({ success: true, data: favorites });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}