import { AdminUser } from "../models/adminUser.model.js";
import { BlogPost } from "../models/blogPost.model.js";
import { Lead } from "../models/lead.model.js";
import { Project } from "../models/project.model.js";
import { Service } from "../models/service.model.js";
import { ActivityLog } from "../models/activityLog.model.js";

const getDashboardStats = async () => {
  const [admins, leads, blogs, projects, services] = await Promise.all([
    AdminUser.countDocuments(),
    Lead.countDocuments(),
    BlogPost.countDocuments(),
    Project.countDocuments(),
    Service.countDocuments(),
  ]);

  return { admins, leads, blogs, projects, services };
};

const getMonthlyInquiries = async () => {
  const results = await Lead.aggregate([
    {
      $group: {
        _id: { $month: "$createdAt" },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  return results.map((item) => ({ month: item._id, count: item.count }));
};

const getPopularContent = async () => {
  const [blogs, services] = await Promise.all([
    BlogPost.find({ status: "published" })
      .sort("-viewCount")
      .limit(5)
      .select("title viewCount"),
    Service.find({ status: "published" })
      .sort("-updatedAt")
      .limit(5)
      .select("title updatedAt"),
  ]);

  return { blogs, services };
};

const getRecentActivity = async () =>
  ActivityLog.find().sort("-createdAt").limit(10).populate("admin", "name role");

export { getDashboardStats, getMonthlyInquiries, getPopularContent, getRecentActivity };
