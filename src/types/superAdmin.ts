export type IntegrationMode = "disconnected" | "custom";

export type SessionStrategy = "stateless-token" | "cookie-session" | "custom";

export type Capability =
  | "manage_users"
  | "manage_roles"
  | "manage_content"
  | "manage_branding"
  | "manage_integrations"
  | "manage_security"
  | "manage_billing";

export type RoleDefinition = {
  roleName: string;
  capabilities: Capability[];
};

export type WebsiteSettings = {
  brandName: string;
  applicationName: string;
  supportEmail: string;
  allowPublicRegistration: boolean;
};

export type AuthIntegrationConfig = {
  mode: IntegrationMode;
  provider: "firebase" | "custom" | "none";
  authBaseUrl: string;
  sessionStrategy: SessionStrategy;
  allowLogin: boolean;
  allowSignup: boolean;
  allowPasswordReset: boolean;
};

export type DatabaseIntegrationConfig = {
  mode: IntegrationMode;
  provider: "firestore" | "postgres" | "mysql" | "mongodb" | "custom" | "none";
  connectionLabel: string;
  notes: string;
};

export type ApiIntegrationConfig = {
  mode: IntegrationMode;
  baseUrl: string;
  healthPath: string;
  notes: string;
};

export type StorageIntegrationConfig = {
  mode: IntegrationMode;
  provider: "firebase-storage" | "s3-compatible" | "custom" | "none";
  bucketOrContainer: string;
  notes: string;
};

export type FirebaseIntegrationConfig = {
  mode: IntegrationMode;
  projectId: string;
  authDomain: string;
  storageBucket: string;
  appId: string;
  measurementId: string;
};

export type UserManagementConfig = {
  mode: IntegrationMode;
  defaultRole: string;
  allowSelfDelete: boolean;
  allowEmailChange: boolean;
};

export type SuperAdminSettings = {
  website: WebsiteSettings;
  auth: AuthIntegrationConfig;
  database: DatabaseIntegrationConfig;
  api: ApiIntegrationConfig;
  storage: StorageIntegrationConfig;
  firebase: FirebaseIntegrationConfig;
  userManagement: UserManagementConfig;
  roles: RoleDefinition[];
};
