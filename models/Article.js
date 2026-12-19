import mongoose from "mongoose";

const ContentBlockSchema = new mongoose.Schema(
  {
    type: { type: String }, // paragraph | image
    text: String,
    src: String,
    alt: String,
    caption: String,
  },
  { _id: false }
);

const ArticleSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    img: String,
    imgArticleOne: String,
    Author: String,
    Date: String,
    readingTime: String,
    type: { type: String, enum: ["article", "cinemaNews"], default: "article" },
    content: [ContentBlockSchema],
  },
  { timestamps: true, id: false } // id:false تا فیلد عددی id ما با virtual پیش‌فرض Mongoose تداخل نکند
);

export default mongoose.models.Article || mongoose.model("Article", ArticleSchema);