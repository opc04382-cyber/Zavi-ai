import { StorageIntegrationConfig } from "../types/superAdmin";

export function getStorageServiceStatus(config: StorageIntegrationConfig) {
  if (config.mode === "disconnected") {
    return "Disconnected (safe mode)";
  }

  return `Connected (${config.provider})`;
}

export function assertStorageReady(config: StorageIntegrationConfig) {
  if (config.mode !== "custom") {
    throw new Error(
      "Storage is disconnected. Add your own storage service first.",
    );
  }
}
