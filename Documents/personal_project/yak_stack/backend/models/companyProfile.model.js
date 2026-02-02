import mongoose, { Schema } from "mongoose";

const companyProfileSchema = new Schema(
  {
    name: { type: String, required: true },
    logoUrl: String,
    tagline: String,
    about: String,
    mission: String,
    vision: String,
    contact: {
      email: String,
      phone: String,
      address: String,
    },
    socialLinks: {
      linkedin: String,
      twitter: String,
      github: String,
      youtube: String,
      website: String,
    },
    seo: {
      title: String,
      description: String,
      keywords: [String],
    },
  },
  { timestamps: true }
);

export const CompanyProfile = mongoose.model(
  "CompanyProfile",
  companyProfileSchema
);
