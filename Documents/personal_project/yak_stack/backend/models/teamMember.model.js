import mongoose, { Schema } from "mongoose";

const teamMemberSchema = new Schema(
  {
    name: { type: String, required: true },
    role: String,
    bio: String,
    photoUrl: String,
    socialLinks: {
      linkedin: String,
      twitter: String,
      github: String,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const TeamMember = mongoose.model("TeamMember", teamMemberSchema);
