import { ApiIntegrationConfig } from "../types/superAdmin";

export function getApiServiceStatus(config: ApiIntegrationConfig) {
  if (config.mode === "disconnected") {
    return "Disconnected (safe mode)";
  }

  return `Connected (${config.baseUrl || "custom endpoint"})`;
}

export function assertApiReady(config: ApiIntegrationConfig) {
  if (config.mode !== "custom") {
    throw new Error("API is disconnected. Add your own API endpoint first.");
  }
}
