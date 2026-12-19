import dbConnect from "@/lib/mongodb";
import Article from "@/models/Article";

export default async function handler(req, res) {
  const id = Number(req.query.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  try {
    await dbConnect();
    const article = await Article.findOne({ id }).lean();
    if (!article) return res.status(404).json({ error: "Not found" });
    return res.status(200).json({ success: true, data: article });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}