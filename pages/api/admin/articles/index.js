import { requireAdmin } from "@/lib/requireAdmin";
import dbConnect from "@/lib/mongodb";
import Article from "@/models/Article";

export default async function handler(req, res) {
  const session = await requireAdmin(req, res);
  if (!session) return;

  await dbConnect();

  if (req.method === "GET") {
    const articles = await Article.find({}).sort({ id: 1 }).lean();
    return res.status(200).json({ success: true, data: articles });
  }

  if (req.method === "POST") {
    try {
      const {
        title,
        img,
        imgArticleOne,
        Author,
        Date,
        readingTime,
        type,
        content,
      } = req.body;

      if (!title || !img) {
        return res.status(400).json({ error: "عنوان و لینک تصویر اصلی الزامی است" });
      }

      const lastArticle = await Article.findOne({}).sort({ id: -1 }).lean();
      const newId = lastArticle ? lastArticle.id + 1 : 1;

      const created = await Article.create({
        id: newId,
        title,
        img,
        imgArticleOne: imgArticleOne || "",
        Author: Author || "",
        Date: Date || "",
        readingTime: readingTime || "",
        type: type === "cinemaNews" ? "cinemaNews" : "article",
        content: Array.isArray(content) ? content : [],
      });

      return res.status(201).json({ success: true, data: created });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: "Method Not Allowed" });
}