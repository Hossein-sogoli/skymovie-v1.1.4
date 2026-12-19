import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";
import Favorite from "@/models/Favorite";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    await dbConnect();

    const [movies, favorites] = await Promise.all([
      Movie.find({}).lean(),
      Favorite.find({}).lean(),
    ]);

    const data = [...favorites, ...movies].map((movie) => ({
      ...movie,
      _id: undefined,
      searchTitle: (movie.title || "")
        .replace(/^(دانلود فیلم|دانلود سریال)\s+/i, "")
        .trim(),
      year: movie.year || (movie.title?.match(/\d{4}/)?.[0] || ""),
      primaryGenre: movie.genreOne || movie.genre || movie.genreTwo || "",
      slug: `movies/${movie.id}`,
    }));

    return res.status(200).json({ data });
  } catch (err) {
    console.error("search-index error:", err);
    return res.status(500).json({ error: err.message });
  }
}