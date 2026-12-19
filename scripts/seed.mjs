// scripts/seed.mjs
import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  throw new Error("MONGODB_URI در .env.local تنظیم نشده است");
}

const jsonPath = path.join(process.cwd(), "datebase", "db.json");
const raw = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));

const movies = (raw.newMovie || []).map((m) => ({
  ...m,
  scoreNumeric: parseFloat(m.score) || 0,
}));

const favorites = raw.moviesFavorite || [];
const articles = raw.Article || [];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;

  const targets = [
    ["articles", articles],
    ["movies", movies],
    ["favorites", favorites],
  ];

  for (const [name, docs] of targets) {
    await db.collection(name).deleteMany({});
    if (docs.length) {
      await db.collection(name).insertMany(docs);
      await db.collection(name).createIndex({ id: 1 }, { unique: true });
    }
    console.log(`✅ ${name}: ${docs.length} سند وارد شد`);
  }

  // ایندکس‌های کمکی برای فیلترها
  await db.collection("articles").createIndex({ type: 1 });
  await db.collection("movies").createIndex({ category: 1, genreOne: 1, genreTwo: 1 });
  await db.collection("movies").createIndex({ scoreNumeric: -1 });

  await mongoose.disconnect();
  console.log("🎉 انتقال داده با موفقیت کامل شد");
}

seed().catch((err) => {
  console.error("❌ خطا در Seed:", err);
  process.exit(1);
});