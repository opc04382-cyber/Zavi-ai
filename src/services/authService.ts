import { AuthIntegrationConfig } from "../types/superAdmin";

export function getAuthServiceStatus(config: AuthIntegrationConfig) {
  if (config.mode === "disconnected") {
    return "Disconnected (safe mode)";
  }

  return `Connected (${config.provider})`;
}

export function assertAuthReady(config: AuthIntegrationConfig) {
  if (config.mode !== "custom") {
    throw new Error(
      "Authentication is disconnected. Add your own auth service first.",
    );
  }
}
