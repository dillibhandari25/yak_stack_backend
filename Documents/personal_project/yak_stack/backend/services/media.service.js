import { MediaFile } from "../models/mediaFile.model.js";
import { ApiError } from "../utils/apiError.js";
import { buildSort, parsePagination } from "../utils/queryHelper.js";

const listMedia = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.type) filter.type = query.type;
  if (query.visibility) filter.visibility = query.visibility;

  const [items, total] = await Promise.all([
    MediaFile.find(filter).sort(buildSort(query)).skip(skip).limit(limit),
    MediaFile.countDocuments(filter),
  ]);
  return { items, total };
};

const createMedia = async (payload) => MediaFile.create(payload);

const updateMedia = async (id, payload) => {
  const media = await MediaFile.findByIdAndUpdate(id, payload, { new: true });
  if (!media) throw new ApiError(404, "Media file not found");
  return media;
};

const deleteMedia = async (id) => {
  const media = await MediaFile.findByIdAndDelete(id);
  if (!media) throw new ApiError(404, "Media file not found");
  return media;
};

export { listMedia, createMedia, updateMedia, deleteMedia };
