import {
  DatabaseIntegrationConfig,
  PurchaseProofRecord,
  PurchaseProofStatus,
  SuperAdminSettings,
} from "../types/superAdmin";

const DEFAULT_DATABASE_SETTINGS_KEY = "faizan.super-admin.db.settings.v1";
const PURCHASE_PROOF_STORAGE_SUFFIX = "purchase-proofs.v1";

type SuperAdminDatabaseRecord = {
  version: number;
  provider: DatabaseIntegrationConfig["provider"];
  updatedAt: string;
  settings: SuperAdminSettings;
};

function getPersistenceKey(config: DatabaseIntegrationConfig) {
  return config.persistenceKey.trim() || DEFAULT_DATABASE_SETTINGS_KEY;
}

function getPurchaseProofPersistenceKey(config: DatabaseIntegrationConfig) {
  return `${getPersistenceKey(config)}.${PURCHASE_PROOF_STORAGE_SUFFIX}`;
}

export function getDatabaseServiceStatus(config: DatabaseIntegrationConfig) {
  if (config.mode === "disconnected") {
    return "Disconnected (safe mode)";
  }

  const label = config.connectionLabel.trim() || "Unnamed database";
  return `Connected (${config.provider} • ${label})`;
}

export function assertDatabaseReady(config: DatabaseIntegrationConfig) {
  if (config.mode !== "custom") {
    throw new Error(
      "Database is disconnected. Add your own database config first.",
    );
  }
}

export async function loadSuperAdminSettingsFromDatabase(
  config: DatabaseIntegrationConfig,
): Promise<SuperAdminSettings | null> {
  assertDatabaseReady(config);

  try {
    const raw = localStorage.getItem(getPersistenceKey(config));

    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as SuperAdminDatabaseRecord;

    if (!parsed?.settings) {
      return null;
    }

    return parsed.settings;
  } catch {
    return null;
  }
}

export async function saveSuperAdminSettingsToDatabase(
  config: DatabaseIntegrationConfig,
  settings: SuperAdminSettings,
): Promise<{ updatedAt: string; persistenceKey: string }> {
  assertDatabaseReady(config);

  const updatedAt = new Date().toISOString();
  const persistenceKey = getPersistenceKey(config);

  const payload: SuperAdminDatabaseRecord = {
    version: 1,
    provider: config.provider,
    updatedAt,
    settings,
  };

  localStorage.setItem(persistenceKey, JSON.stringify(payload, null, 2));

  return { updatedAt, persistenceKey };
}

export type PurchaseProofSubmissionInput = {
  payerName: string;
  whatsappNumber: string;
  transactionReference: string;
  amountPaid: string;
  planName: string;
  screenshotUrl?: string;
};

export async function loadPurchaseProofSubmissions(
  config: DatabaseIntegrationConfig,
): Promise<PurchaseProofRecord[]> {
  assertDatabaseReady(config);

  try {
    const raw = localStorage.getItem(getPurchaseProofPersistenceKey(config));

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as PurchaseProofRecord[];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export async function savePurchaseProofSubmission(
  config: DatabaseIntegrationConfig,
  input: PurchaseProofSubmissionInput,
): Promise<PurchaseProofRecord> {
  assertDatabaseReady(config);

  const existing = await loadPurchaseProofSubmissions(config);
  const now = new Date().toISOString();
  const id = `proof_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const payload: PurchaseProofRecord = {
    id,
    createdAt: now,
    updatedAt: now,
    status: "pending",
    payerName: input.payerName.trim(),
    whatsappNumber: input.whatsappNumber.trim(),
    transactionReference: input.transactionReference.trim(),
    amountPaid: input.amountPaid.trim(),
    planName: input.planName.trim(),
    screenshotUrl: (input.screenshotUrl || "").trim(),
    ownerNote: "",
  };

  localStorage.setItem(
    getPurchaseProofPersistenceKey(config),
    JSON.stringify([payload, ...existing], null, 2),
  );

  return payload;
}

export async function updatePurchaseProofStatus(
  config: DatabaseIntegrationConfig,
  proofId: string,
  status: PurchaseProofStatus,
  ownerNote: string,
): Promise<void> {
  assertDatabaseReady(config);

  const existing = await loadPurchaseProofSubmissions(config);
  const updated = existing.map((item) =>
    item.id === proofId
      ? {
          ...item,
          status,
          ownerNote: ownerNote.trim(),
          updatedAt: new Date().toISOString(),
        }
      : item,
  );

  localStorage.setItem(
    getPurchaseProofPersistenceKey(config),
    JSON.stringify(updated, null, 2),
  );
}
