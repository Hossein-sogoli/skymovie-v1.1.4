import { requireAdmin } from "@/lib/requireAdmin";
import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";

export default async function handler(req, res) {
  const session = await requireAdmin(req, res);
  if (!session) return;

  await dbConnect();

  if (req.method === "GET") {
    const movies = await Movie.find({}).sort({ id: 1 }).lean();
    return res.status(200).json({ success: true, data: movies });
  }

  if (req.method === "POST") {
    try {
      const {
        title,
        img,
        genreOne,
        genreTwo,
        category,
        country,
        time,
        score,
        summary,
        ageRating,
        mood,
      } = req.body;

      if (!title || !img) {
        return res.status(400).json({ error: "عنوان و لینک تصویر الزامی است" });
      }

      const lastMovie = await Movie.findOne({}).sort({ id: -1 }).lean();
      const newId = lastMovie ? lastMovie.id + 1 : 1;

      const created = await Movie.create({
        id: newId,
        title,
        img,
        genreOne: genreOne || "",
        genreTwo: genreTwo || "",
        category: category || "",
        country: country || "",
        time: time ? Number(time) : null,
        score: score === "" || score === undefined ? null : score,
        scoreNumeric: parseFloat(score) || 0,
        summary: summary || "",
        ageRating: ageRating || "",
        mood: Array.isArray(mood)
          ? mood
          : typeof mood === "string" && mood.trim()
          ? mood.split(",").map((s) => s.trim()).filter(Boolean)
          : [],
      });

      return res.status(201).json({ success: true, data: created });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: "Method Not Allowed" });
}