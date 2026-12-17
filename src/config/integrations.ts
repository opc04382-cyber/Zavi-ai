import { SuperAdminSettings } from "../types/superAdmin";

export const SUPER_ADMIN_SETTINGS_STORAGE_KEY =
  "faizan.super-admin.settings.v1";

export const defaultSuperAdminSettings: SuperAdminSettings = {
  website: {
    brandName: "Faizan Service",
    applicationName: "Faizan Service",
    supportEmail: "support@faizanservice.com",
    allowPublicRegistration: false,
  },
  ownerControl: {
    ownerName: "Faizan Rajak",
    serviceName: "Faizan Service",
    ownerEmail: "owner@faizanservice.com",
    ownerPhone: "+92-300-0000000",
    whatsappNumber: "+92-300-0000000",
    paymentAccountTitle: "Faizan Rajak",
    paymentAccountNumber: "0000-0000000-0",
    paymentInstructions:
      "Payment bhejne ke baad screenshot/proof submit karein. Verification ke baad access activate kiya jayega.",
    adminAccessCode: "faizan-admin-2026",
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
    mode: "custom",
    provider: "browser-local",
    connectionLabel: "Faizan Service Browser Database",
    persistenceKey: "faizan.super-admin.db.settings.v1",
    notes:
      "Step 4 active: persistent browser database is connected as the default storage layer. Replace with your external backend when ready.",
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
