import { UserManagementConfig } from "../types/superAdmin";

export function getUserManagementStatus(config: UserManagementConfig) {
  if (config.mode === "disconnected") {
    return "Disconnected (safe mode)";
  }

  return `Connected (default role: ${config.defaultRole})`;
}

export function assertUserManagementReady(config: UserManagementConfig) {
  if (config.mode !== "custom") {
    throw new Error(
      "User management is disconnected. Add your own backend first.",
    );
  }
}
