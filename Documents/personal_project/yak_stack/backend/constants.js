export const DB_NAME = "yak_stack_db";

export const ROLE = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  CONTENT_MANAGER: "Content Manager",
};

export const PERMISSION = {
  MANAGE_ADMINS: "manage_admins",
  MANAGE_COMPANY: "manage_company",
  MANAGE_SERVICES: "manage_services",
  MANAGE_PROJECTS: "manage_projects",
  MANAGE_BLOGS: "manage_blogs",
  MANAGE_LEADS: "manage_leads",
  MANAGE_TEAM: "manage_team",
  MANAGE_CAREERS: "manage_careers",
  MANAGE_MEDIA: "manage_media",
  MANAGE_SETTINGS: "manage_settings",
  VIEW_ANALYTICS: "view_analytics",
};

export const ROLE_PERMISSIONS = {
  [ROLE.SUPER_ADMIN]: Object.values(PERMISSION),
  [ROLE.ADMIN]: [
    PERMISSION.MANAGE_COMPANY,
    PERMISSION.MANAGE_SERVICES,
    PERMISSION.MANAGE_PROJECTS,
    PERMISSION.MANAGE_BLOGS,
    PERMISSION.MANAGE_LEADS,
    PERMISSION.MANAGE_TEAM,
    PERMISSION.MANAGE_CAREERS,
    PERMISSION.MANAGE_MEDIA,
    PERMISSION.VIEW_ANALYTICS,
  ],
  [ROLE.CONTENT_MANAGER]: [
    PERMISSION.MANAGE_BLOGS,
    PERMISSION.MANAGE_SERVICES,
    PERMISSION.MANAGE_PROJECTS,
    PERMISSION.MANAGE_MEDIA,
  ],
};

export const DEFAULT_PAGE_LIMIT = 20;
