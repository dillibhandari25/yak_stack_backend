import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  listMedia,
  createMedia,
  updateMedia,
  deleteMedia,
} from "../services/media.service.js";
import { logActivity } from "../services/activity.service.js";

const getMedia = asyncHandler(async (req, res) => {
  const result = await listMedia(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Media fetched" }));
});

const addMedia = asyncHandler(async (req, res) => {
  const file = req.file;
  const media = await createMedia({
    name: file?.originalname || req.body.name,
    url: file ? `/uploads/${file.filename}` : req.body.url,
    type: file?.mimetype || req.body.type,
    size: file?.size || req.body.size,
    visibility: req.body.visibility || "public",
  });
  await logActivity({
    adminId: req.user?._id,
    action: "media_uploaded",
    target: media._id,
  });
  res
    .status(201)
    .json(new ApiResponse({ data: media, message: "Media created" }));
});

const editMedia = asyncHandler(async (req, res) => {
  const media = await updateMedia(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "media_updated",
    target: media._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: media, message: "Media updated" }));
});

const removeMedia = asyncHandler(async (req, res) => {
  const media = await deleteMedia(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "media_deleted",
    target: media._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: media, message: "Media removed" }));
});

export { getMedia, addMedia, editMedia, removeMedia };
