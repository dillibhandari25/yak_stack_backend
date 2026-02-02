import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  listBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../services/blogs.service.js";
import { logActivity } from "../services/activity.service.js";

const getBlogs = asyncHandler(async (req, res) => {
  const result = await listBlogs(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Blogs fetched" }));
});

const addBlog = asyncHandler(async (req, res) => {
  const blog = await createBlog({ ...req.body, author: req.user?._id });
  await logActivity({
    adminId: req.user?._id,
    action: "blog_created",
    target: blog._id,
  });
  res
    .status(201)
    .json(new ApiResponse({ data: blog, message: "Blog created" }));
});

const editBlog = asyncHandler(async (req, res) => {
  const blog = await updateBlog(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "blog_updated",
    target: blog._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: blog, message: "Blog updated" }));
});

const removeBlog = asyncHandler(async (req, res) => {
  const blog = await deleteBlog(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "blog_deleted",
    target: blog._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: blog, message: "Blog removed" }));
});

export { getBlogs, addBlog, editBlog, removeBlog };
