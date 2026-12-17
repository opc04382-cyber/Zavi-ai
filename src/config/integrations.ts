import { SuperAdminSettings } from "../types/superAdmin";

export const SUPER_ADMIN_SETTINGS_STORAGE_KEY =
  "faizan.super-admin.settings.v1";

export const defaultSuperAdminSettings: SuperAdminSettings = {
  website: {
    brandName: "FAIZAN",
    applicationName: "FAIZAN",
    supportEmail: "support@faizan.ai",
    allowPublicRegistration: false,
  },
  auth: {
    mode: "disconnected",
    provider: "none",
    authBaseUrl: "",
    sessionStrategy: "custom",
    allowLogin: false,
    allowSignup: false,
    allowPasswordReset: false,
  },
  database: {
    mode: "disconnected",
    provider: "none",
    connectionLabel: "",
    notes:
      "No active database is connected. Connect your own backend before enabling data persistence.",
  },
  api: {
    mode: "disconnected",
    baseUrl: "",
    healthPath: "/health",
    notes:
      "No API endpoints are connected. Configure your own API gateway or backend URL.",
  },
  storage: {
    mode: "disconnected",
    provider: "none",
    bucketOrContainer: "",
    notes:
      "No storage backend is connected. Attach your own object storage before media uploads.",
  },
  firebase: {
    mode: "disconnected",
    projectId: "",
    authDomain: "",
    storageBucket: "",
    appId: "",
    measurementId: "",
  },
  userManagement: {
    mode: "disconnected",
    defaultRole: "viewer",
    allowSelfDelete: false,
    allowEmailChange: false,
  },
  roles: [
    {
      roleName: "owner",
      capabilities: [
        "manage_users",
        "manage_roles",
        "manage_content",
        "manage_branding",
        "manage_integrations",
        "manage_security",
        "manage_billing",
      ],
    },
    {
      roleName: "editor",
      capabilities: ["manage_content", "manage_branding"],
    },
    {
      roleName: "viewer",
      capabilities: [],
    },
  ],
};
