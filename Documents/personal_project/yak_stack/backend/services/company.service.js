import { CompanyProfile } from "../models/companyProfile.model.js";

const getCompanyProfile = async () => {
  const profile = await CompanyProfile.findOne();
  return profile;
};

const upsertCompanyProfile = async (payload) => {
  const profile = await CompanyProfile.findOneAndUpdate({}, payload, {
    new: true,
    upsert: true,
  });
  return profile;
};

export { getCompanyProfile, upsertCompanyProfile };
