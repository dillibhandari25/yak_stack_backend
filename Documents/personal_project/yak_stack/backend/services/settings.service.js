import { Settings } from "../models/settings.model.js";

const getSettings = async () => Settings.findOne();

const updateSettings = async (payload) => {
  const settings = await Settings.findOneAndUpdate({}, payload, {
    new: true,
    upsert: true,
  });
  return settings;
};

export { getSettings, updateSettings };
