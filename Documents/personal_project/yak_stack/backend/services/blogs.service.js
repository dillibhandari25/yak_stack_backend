import { BlogPost } from "../models/blogPost.model.js";
import { ApiError } from "../utils/apiError.js";
import { buildSort, parsePagination } from "../utils/queryHelper.js";

const listBlogs = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.status) filter.status = query.status;
  if (query.search) filter.$text = { $search: query.search };

  const [items, total] = await Promise.all([
    BlogPost.find(filter)
      .populate("author", "name email role")
      .sort(buildSort(query))
      .skip(skip)
      .limit(limit),
    BlogPost.countDocuments(filter),
  ]);
  return { items, total };
};

const createBlog = async (payload) => BlogPost.create(payload);

const updateBlog = async (id, payload) => {
  const blog = await BlogPost.findByIdAndUpdate(id, payload, { new: true });
  if (!blog) throw new ApiError(404, "Blog not found");
  return blog;
};

const deleteBlog = async (id) => {
  const blog = await BlogPost.findByIdAndDelete(id);
  if (!blog) throw new ApiError(404, "Blog not found");
  return blog;
};

const incrementViewCount = async (id) =>
  BlogPost.findByIdAndUpdate(id, { $inc: { viewCount: 1 } }, { new: true });

export { listBlogs, createBlog, updateBlog, deleteBlog, incrementViewCount };
