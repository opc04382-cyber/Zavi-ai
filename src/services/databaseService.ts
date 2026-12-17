import { DatabaseIntegrationConfig } from "../types/superAdmin";

export function getDatabaseServiceStatus(config: DatabaseIntegrationConfig) {
  if (config.mode === "disconnected") {
    return "Disconnected (safe mode)";
  }

  return `Connected (custom ${config.provider})`;
}

export function assertDatabaseReady(config: DatabaseIntegrationConfig) {
  if (config.mode !== "custom") {
    throw new Error(
      "Database is disconnected. Add your own database config first.",
    );
  }
}
