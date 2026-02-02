import mongoose, { Schema } from "mongoose";

const blogPostSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    excerpt: String,
    content: String,
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    categories: [String],
    tags: [String],
    author: { type: Schema.Types.ObjectId, ref: "AdminUser" },
    coverImageUrl: String,
    viewCount: { type: Number, default: 0 },
    seo: {
      title: String,
      description: String,
      keywords: [String],
    },
  },
  { timestamps: true }
);

blogPostSchema.index({ title: "text", excerpt: "text", content: "text" });

export const BlogPost = mongoose.model("BlogPost", blogPostSchema);
