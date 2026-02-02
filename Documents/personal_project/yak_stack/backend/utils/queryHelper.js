import { DEFAULT_PAGE_LIMIT } from "../constants.js";

const parsePagination = (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(
    Math.max(parseInt(query.limit || DEFAULT_PAGE_LIMIT, 10), 1),
    100
  );
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

const buildSort = (query, fallback = "-createdAt") =>
  query.sort ? query.sort.split(",").join(" ") : fallback;

export { parsePagination, buildSort };
