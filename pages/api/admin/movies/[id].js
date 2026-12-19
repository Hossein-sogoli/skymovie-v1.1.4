import { requireAdmin } from "@/lib/requireAdmin";
import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";

export default async function handler(req, res) {
  const session = await requireAdmin(req, res);
  if (!session) return;

  const id = Number(req.query.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "شناسه نامعتبر است" });
  }

  await dbConnect();

  if (req.method === "PUT") {
    try {
      const updates = { ...req.body };

      if (updates.time !== undefined && updates.time !== "") {
        updates.time = Number(updates.time);
      }
      if (updates.score !== undefined) {
        updates.scoreNumeric = parseFloat(updates.score) || 0;
      }
      if (typeof updates.mood === "string") {
        updates.mood = updates.mood
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }

      const updated = await Movie.findOneAndUpdate(
        { id },
        { $set: updates },
        { new: true }
      ).lean();

      if (!updated) return res.status(404).json({ error: "فیلم یافت نشد" });
      return res.status(200).json({ success: true, data: updated });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === "DELETE") {
    const deleted = await Movie.findOneAndDelete({ id }).lean();
    if (!deleted) return res.status(404).json({ error: "فیلم یافت نشد" });
    return res.status(200).json({ success: true });
  }

  res.setHeader("Allow", ["PUT", "DELETE"]);
  return res.status(405).json({ error: "Method Not Allowed" });
}