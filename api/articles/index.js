import dbConnect from "@/lib/mongodb";
import Article from "@/models/Article";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    await dbConnect();
    const { type } = req.query;
    const filter = type ? { type } : {};
    const articles = await Article.find(filter).sort({ id: 1 }).lean();
    return res.status(200).json({ success: true, data: articles });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}