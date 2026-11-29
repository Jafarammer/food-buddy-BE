import { NODE_ENV } from "../utils/env.js";
import isValidUUID from "../utils/isValidUuid.js";

const parseExistingVideoIds = (existingVideo) => {
  if (existingVideo === undefined) return null;

  let videos;

  try {
    videos = JSON.parse(existingVideo);
  } catch {
    const error = new Error("Invalid existing videos JSON");
    error.statusCode = 400;
    throw error;
  }

  if (
    !Array.isArray(videos) ||
    !videos.every(
      (video) =>
        video &&
        typeof video === "object" &&
        !Array.isArray(video) &&
        video.id !== undefined &&
        video.id !== null,
    )
  ) {
    const error = new Error("Invalid existing videos format");
    error.statusCode = 400;
    throw error;
  }

  const ids = videos.map((video) => video.id);

  const isValidIds = ids.every((id) =>
    NODE_ENV === "development"
      ? Number.isInteger(Number(id)) && Number(id) > 0
      : isValidUUID(id),
  );

  if (!isValidIds) {
    const error = new Error("Invalid existing video id format");
    error.statusCode = 400;
    throw error;
  }

  return ids;
};

const validasiFiles = {
  parseExistingVideoIds,
};

export default validasiFiles;
