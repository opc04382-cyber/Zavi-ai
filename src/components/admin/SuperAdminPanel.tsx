import { useEffect, useMemo, useState } from "react";
import {
  SUPER_ADMIN_SETTINGS_STORAGE_KEY,
  defaultSuperAdminSettings,
} from "../../config/integrations";
import { getApiServiceStatus } from "../../services/apiService";
import { getAuthServiceStatus } from "../../services/authService";
import {
  getDatabaseServiceStatus,
  loadPurchaseProofSubmissions,
  loadSuperAdminSettingsFromDatabase,
  saveSuperAdminSettingsToDatabase,
  updatePurchaseProofStatus,
} from "../../services/databaseService";
import { getStorageServiceStatus } from "../../services/storageService";
import { getUserManagementStatus } from "../../services/userManagementService";
import {
  Capability,
  PurchaseProofRecord,
  PurchaseProofStatus,
  SuperAdminSettings,
} from "../../types/superAdmin";

type SuperAdminPanelProps = {
  onExit: () => void;
};

const capabilityLabels: Record<Capability, string> = {
  manage_users: "Manage users",
  manage_roles: "Manage roles",
  manage_content: "Manage content",
  manage_branding: "Manage branding",
  manage_integrations: "Manage integrations",
  manage_security: "Manage security",
  manage_billing: "Manage billing",
};

const SUPER_ADMIN_SESSION_KEY = "faizan.super-admin.session.v1";

const purchaseProofStatusStyles: Record<PurchaseProofStatus, string> = {
  pending: "text-amber-300 border-amber-400/20 bg-amber-500/10",
  approved: "text-emerald-300 border-emerald-400/20 bg-emerald-500/10",
  rejected: "text-red-300 border-red-400/20 bg-red-500/10",
};

function mergeWithDefaults(
  parsed: Partial<SuperAdminSettings>,
): SuperAdminSettings {
  return {
    ...defaultSuperAdminSettings,
    ...parsed,
    website: { ...defaultSuperAdminSettings.website, ...parsed.website },
    ownerControl: {
      ...defaultSuperAdminSettings.ownerControl,
      ...parsed.ownerControl,
    },
    auth: { ...defaultSuperAdminSettings.auth, ...parsed.auth },
    database: { ...defaultSuperAdminSettings.database, ...parsed.database },
    api: { ...defaultSuperAdminSettings.api, ...parsed.api },
    storage: { ...defaultSuperAdminSettings.storage, ...parsed.storage },
    firebase: { ...defaultSuperAdminSettings.firebase, ...parsed.firebase },
    userManagement: {
      ...defaultSuperAdminSettings.userManagement,
      ...parsed.userManagement,
    },
    roles: parsed.roles?.length
      ? parsed.roles
      : defaultSuperAdminSettings.roles,
  };
}

function loadSettings(): SuperAdminSettings {
  try {
    const raw = localStorage.getItem(SUPER_ADMIN_SETTINGS_STORAGE_KEY);

    if (!raw) {
      return defaultSuperAdminSettings;
    }

    const parsed = JSON.parse(raw) as SuperAdminSettings;
    return mergeWithDefaults(parsed);
  } catch {
    return defaultSuperAdminSettings;
  }
}

function hasActiveOwnerSession(): boolean {
  const sessionValue = sessionStorage.getItem(SUPER_ADMIN_SESSION_KEY);
  return sessionValue === "granted";
}

export function SuperAdminPanel({ onExit }: SuperAdminPanelProps) {
  const [settings, setSettings] = useState<SuperAdminSettings>(loadSettings);
  const [notice, setNotice] = useState(
    "Database persistence is active in browser storage. You can swap to your external DB anytime.",
  );
  const [isAuthenticated, setIsAuthenticated] = useState(hasActiveOwnerSession);
  const [ownerEmailInput, setOwnerEmailInput] = useState("");
  const [ownerCodeInput, setOwnerCodeInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const [purchaseProofs, setPurchaseProofs] = useState<PurchaseProofRecord[]>(
    [],
  );
  const [proofNotes, setProofNotes] = useState<Record<string, string>>({});
  const [isProofSyncing, setIsProofSyncing] = useState(false);

  const statuses = useMemo(
    () => ({
      database: getDatabaseServiceStatus(settings.database),
      auth: getAuthServiceStatus(settings.auth),
      api: getApiServiceStatus(settings.api),
      storage: getStorageServiceStatus(settings.storage),
      userManagement: getUserManagementStatus(settings.userManagement),
    }),
    [settings],
  );

  useEffect(() => {
    let isMounted = true;

    const hydrateFromDatabase = async () => {
      if (settings.database.mode !== "custom") {
        return;
      }

      setIsSyncing(true);

      try {
        const dbSettings = await loadSuperAdminSettingsFromDatabase(
          settings.database,
        );

        if (!dbSettings || !isMounted) {
          return;
        }

        setSettings(mergeWithDefaults(dbSettings));
        localStorage.setItem(
          SUPER_ADMIN_SETTINGS_STORAGE_KEY,
          JSON.stringify(mergeWithDefaults(dbSettings), null, 2),
        );
        setNotice("Settings loaded from connected database persistence.");
      } catch {
        if (isMounted) {
          setNotice(
            "Database read failed. Local settings are still available safely.",
          );
        }
      } finally {
        if (isMounted) {
          setIsSyncing(false);
        }
      }
    };

    void hydrateFromDatabase();

    return () => {
      isMounted = false;
    };
  }, [settings.database.mode, settings.database.persistenceKey]);

  useEffect(() => {
    let isMounted = true;

    const syncPurchaseProofs = async () => {
      if (!isAuthenticated || settings.database.mode !== "custom") {
        if (isMounted) {
          setPurchaseProofs([]);
        }
        return;
      }

      setIsProofSyncing(true);

      try {
        const records = await loadPurchaseProofSubmissions(settings.database);

        if (isMounted) {
          setPurchaseProofs(records);
        }
      } catch {
        if (isMounted) {
          setPurchaseProofs([]);
        }
      } finally {
        if (isMounted) {
          setIsProofSyncing(false);
        }
      }
    };

    void syncPurchaseProofs();

    return () => {
      isMounted = false;
    };
  }, [
    isAuthenticated,
    settings.database.mode,
    settings.database.persistenceKey,
  ]);

  const handleOwnerLogin = () => {
    const emailMatch =
      ownerEmailInput.trim().toLowerCase() ===
      settings.ownerControl.ownerEmail.trim().toLowerCase();
    const codeMatch =
      ownerCodeInput.trim() === settings.ownerControl.adminAccessCode.trim();

    if (!emailMatch || !codeMatch) {
      setAuthError("Invalid owner email or admin access code.");
      return;
    }

    sessionStorage.setItem(SUPER_ADMIN_SESSION_KEY, "granted");
    setIsAuthenticated(true);
    setAuthError("");
    setNotice("Owner access granted. You can now manage all admin controls.");
  };

  const handleOwnerLogout = () => {
    sessionStorage.removeItem(SUPER_ADMIN_SESSION_KEY);
    setIsAuthenticated(false);
    setOwnerCodeInput("");
    setAuthError("");
    setNotice("Owner session ended.");
  };

  const saveLocally = async () => {
    setIsSyncing(true);

    try {
      localStorage.setItem(
        SUPER_ADMIN_SETTINGS_STORAGE_KEY,
        JSON.stringify(settings, null, 2),
      );

      if (settings.database.mode === "custom") {
        const result = await saveSuperAdminSettingsToDatabase(
          settings.database,
          settings,
        );

        setNotice(
          `Saved locally and persisted to database (${result.persistenceKey}) at ${new Date(result.updatedAt).toLocaleString()}.`,
        );
        return;
      }

      setNotice("Saved locally. Database mode is disconnected.");
    } catch {
      setNotice("Save failed. Please verify database settings and retry.");
    } finally {
      setIsSyncing(false);
    }
  };

  const resetToDefaults = async () => {
    setIsSyncing(true);

    try {
      localStorage.setItem(
        SUPER_ADMIN_SETTINGS_STORAGE_KEY,
        JSON.stringify(defaultSuperAdminSettings, null, 2),
      );
      setSettings(defaultSuperAdminSettings);

      if (defaultSuperAdminSettings.database.mode === "custom") {
        await saveSuperAdminSettingsToDatabase(
          defaultSuperAdminSettings.database,
          defaultSuperAdminSettings,
        );
      }

      setNotice(
        "Reset complete and defaults persisted to active database storage.",
      );
    } catch {
      setNotice("Reset complete locally but database persistence failed.");
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSyncFromDatabase = async () => {
    if (settings.database.mode !== "custom") {
      setNotice("Database mode is disconnected. Enable custom mode first.");
      return;
    }

    setIsSyncing(true);

    try {
      const dbSettings = await loadSuperAdminSettingsFromDatabase(
        settings.database,
      );

      if (!dbSettings) {
        setNotice("No persisted record found in database storage yet.");
        return;
      }

      const merged = mergeWithDefaults(dbSettings);
      setSettings(merged);
      localStorage.setItem(
        SUPER_ADMIN_SETTINGS_STORAGE_KEY,
        JSON.stringify(merged, null, 2),
      );
      setNotice("Database record synced into current admin settings.");
    } catch {
      setNotice("Database sync failed. Please verify your DB configuration.");
    } finally {
      setIsSyncing(false);
    }
  };

  const handleProofStatusUpdate = async (
    proofId: string,
    status: PurchaseProofStatus,
  ) => {
    if (settings.database.mode !== "custom") {
      setNotice("Proof review requires custom database mode.");
      return;
    }

    setIsProofSyncing(true);

    try {
      await updatePurchaseProofStatus(
        settings.database,
        proofId,
        status,
        proofNotes[proofId] || "",
      );
      const refreshed = await loadPurchaseProofSubmissions(settings.database);
      setPurchaseProofs(refreshed);
      setNotice("Payment proof status updated successfully.");
    } catch {
      setNotice("Failed to update proof status. Try again.");
    } finally {
      setIsProofSyncing(false);
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(settings, null, 2)], {
      type: "application/json",
    });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = "faizan-super-admin-settings.json";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(objectUrl);
    setNotice("Configuration file exported.");
  };

  const setRoleCapability = (
    roleIndex: number,
    capability: Capability,
    enabled: boolean,
  ) => {
    setSettings((prev) => {
      const roles = [...prev.roles];
      const currentRole = roles[roleIndex];
      const nextCapabilities = enabled
        ? [...new Set([...currentRole.capabilities, capability])]
        : currentRole.capabilities.filter((item) => item !== capability);

      roles[roleIndex] = {
        ...currentRole,
        capabilities: nextCapabilities,
      };

      return { ...prev, roles };
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white px-4 py-8 md:px-8">
        <div className="max-w-lg mx-auto rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
            Owner Protected Access
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            Faizan Service Super Admin
          </h1>
          <p className="text-sm text-gray-300">
            Sirf owner credentials se admin panel open hoga.
          </p>

          <label className="space-y-2 text-sm block">
            <span className="text-gray-300">Owner Email</span>
            <input
              value={ownerEmailInput}
              onChange={(event) => setOwnerEmailInput(event.target.value)}
              placeholder="owner@faizanservice.com"
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
            />
          </label>

          <label className="space-y-2 text-sm block">
            <span className="text-gray-300">Admin Access Code</span>
            <input
              type="password"
              value={ownerCodeInput}
              onChange={(event) => setOwnerCodeInput(event.target.value)}
              placeholder="Enter secure admin code"
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
            />
          </label>

          {authError ? (
            <p className="text-sm text-red-300">{authError}</p>
          ) : (
            <p className="text-xs text-gray-400">
              Default code can be changed after login from Owner Controls.
            </p>
          )}

          <p className="text-xs text-cyan-200/90">
            Note: Yahan jo personal details enter hoti hain woh sirf owner
            verification aur admin control ke liye use hoti hain, public par
            show nahi hoti.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={handleOwnerLogin}
              className="px-4 py-2 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              Verify & Enter
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors"
            >
              Back to Site
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-6 md:px-8 md:py-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-7 backdrop-blur-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                Owner Control Center
              </p>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                Super Admin Ownership
              </h1>
              <p className="text-sm text-gray-300 mt-2 max-w-3xl">
                Database persistence is now active and still keeps ownership in
                your direct control.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => void saveLocally()}
                disabled={isSyncing}
                className="px-4 py-2 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-100 transition-colors disabled:opacity-60"
              >
                {isSyncing ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => void handleSyncFromDatabase()}
                disabled={isSyncing}
                className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors disabled:opacity-60"
              >
                Sync DB
              </button>
              <button
                onClick={exportJson}
                className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors"
              >
                Export JSON
              </button>
              <button
                onClick={() => void resetToDefaults()}
                disabled={isSyncing}
                className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors disabled:opacity-60"
              >
                Reset
              </button>
              <button
                onClick={handleOwnerLogout}
                className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors"
              >
                Logout
              </button>
              <button
                onClick={onExit}
                className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors"
              >
                Back to Site
              </button>
            </div>
          </div>
          <p className="mt-4 text-xs md:text-sm text-cyan-300">{notice}</p>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {Object.entries(statuses).map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                {label}
              </p>
              <p className="text-sm mt-2 text-gray-100">{value}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:p-7 space-y-4">
          <h2 className="text-lg font-semibold">
            Owner Identity & Payment Controls
          </h2>
          <p className="text-sm text-gray-300">
            Is section mein mangi gayi personal information secure owner
            management, payment verification, aur account support ke liye hai.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Owner Name</span>
              <input
                value={settings.ownerControl.ownerName}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      ownerName: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Service Name</span>
              <input
                value={settings.ownerControl.serviceName}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      serviceName: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Owner Email</span>
              <input
                value={settings.ownerControl.ownerEmail}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      ownerEmail: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Owner Phone</span>
              <input
                value={settings.ownerControl.ownerPhone}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      ownerPhone: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">WhatsApp Number</span>
              <input
                value={settings.ownerControl.whatsappNumber}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      whatsappNumber: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Payment Account Title</span>
              <input
                value={settings.ownerControl.paymentAccountTitle}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      paymentAccountTitle: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm md:col-span-2">
              <span className="text-gray-300">Payment Account Number</span>
              <input
                value={settings.ownerControl.paymentAccountNumber}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      paymentAccountNumber: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm md:col-span-2">
              <span className="text-gray-300">Payment Instructions</span>
              <textarea
                value={settings.ownerControl.paymentInstructions}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      paymentInstructions: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 min-h-[90px]"
              />
            </label>
            <label className="space-y-2 text-sm md:col-span-2">
              <span className="text-gray-300">Admin Access Code</span>
              <input
                type="password"
                value={settings.ownerControl.adminAccessCode}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    ownerControl: {
                      ...prev.ownerControl,
                      adminAccessCode: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:p-7 space-y-4">
          <h2 className="text-lg font-semibold">Website & Account Settings</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Brand Name</span>
              <input
                value={settings.website.brandName}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    website: { ...prev.website, brandName: event.target.value },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Support Email</span>
              <input
                value={settings.website.supportEmail}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    website: {
                      ...prev.website,
                      supportEmail: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm md:col-span-2">
              <span className="text-gray-300">Public App Name</span>
              <input
                value={settings.website.applicationName}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    website: {
                      ...prev.website,
                      applicationName: event.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-gray-300">
              <input
                type="checkbox"
                checked={settings.website.allowPublicRegistration}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    website: {
                      ...prev.website,
                      allowPublicRegistration: event.target.checked,
                    },
                  }))
                }
              />
              Allow public registration once backend auth is connected
            </label>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:p-7 space-y-4">
          <h2 className="text-lg font-semibold">Auth & Login Configuration</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Mode</span>
              <select
                value={settings.auth.mode}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    auth: {
                      ...prev.auth,
                      mode: event.target
                        .value as SuperAdminSettings["auth"]["mode"],
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              >
                <option value="disconnected">Disconnected</option>
                <option value="custom">Custom</option>
              </select>
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Provider</span>
              <select
                value={settings.auth.provider}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    auth: {
                      ...prev.auth,
                      provider: event.target
                        .value as SuperAdminSettings["auth"]["provider"],
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              >
                <option value="none">None</option>
                <option value="firebase">Firebase Auth</option>
                <option value="custom">Custom Auth Service</option>
              </select>
            </label>
            <label className="space-y-2 text-sm md:col-span-2">
              <span className="text-gray-300">Auth Base URL</span>
              <input
                value={settings.auth.authBaseUrl}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    auth: { ...prev.auth, authBaseUrl: event.target.value },
                  }))
                }
                placeholder="https://your-auth-service.example.com"
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-gray-300">
              <input
                type="checkbox"
                checked={settings.auth.allowLogin}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    auth: { ...prev.auth, allowLogin: event.target.checked },
                  }))
                }
              />
              Enable login
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-gray-300">
              <input
                type="checkbox"
                checked={settings.auth.allowSignup}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    auth: { ...prev.auth, allowSignup: event.target.checked },
                  }))
                }
              />
              Enable signup
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-gray-300">
              <input
                type="checkbox"
                checked={settings.auth.allowPasswordReset}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    auth: {
                      ...prev.auth,
                      allowPasswordReset: event.target.checked,
                    },
                  }))
                }
              />
              Enable password reset
            </label>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:p-7 space-y-4">
          <h2 className="text-lg font-semibold">
            Database, API, Storage, Firebase
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Database Mode</span>
              <select
                value={settings.database.mode}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    database: {
                      ...prev.database,
                      mode: event.target
                        .value as SuperAdminSettings["database"]["mode"],
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              >
                <option value="disconnected">Disconnected</option>
                <option value="custom">Custom</option>
              </select>
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Database Provider</span>
              <select
                value={settings.database.provider}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    database: {
                      ...prev.database,
                      provider: event.target
                        .value as SuperAdminSettings["database"]["provider"],
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              >
                <option value="none">None</option>
                <option value="browser-local">Browser Local (default)</option>
                <option value="firestore">Firestore</option>
                <option value="postgres">PostgreSQL</option>
                <option value="mysql">MySQL</option>
                <option value="mongodb">MongoDB</option>
                <option value="custom">Custom</option>
              </select>
            </label>

            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Database Label</span>
              <input
                value={settings.database.connectionLabel}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    database: {
                      ...prev.database,
                      connectionLabel: event.target.value,
                    },
                  }))
                }
                placeholder="Faizan Service Database"
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>

            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Persistence Key</span>
              <input
                value={settings.database.persistenceKey}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    database: {
                      ...prev.database,
                      persistenceKey: event.target.value,
                    },
                  }))
                }
                placeholder="faizan.super-admin.db.settings.v1"
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>

            <label className="space-y-2 text-sm md:col-span-2">
              <span className="text-gray-300">Database Notes</span>
              <textarea
                value={settings.database.notes}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    database: { ...prev.database, notes: event.target.value },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 min-h-[90px]"
              />
            </label>

            <label className="space-y-2 text-sm md:col-span-2">
              <span className="text-gray-300">API Base URL</span>
              <input
                value={settings.api.baseUrl}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    api: {
                      ...prev.api,
                      baseUrl: event.target.value,
                      mode: "custom",
                    },
                  }))
                }
                placeholder="https://your-api.example.com"
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>

            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Firebase Project ID</span>
              <input
                value={settings.firebase.projectId}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    firebase: {
                      ...prev.firebase,
                      projectId: event.target.value,
                      mode: "custom",
                    },
                  }))
                }
                placeholder="your-project-id"
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Firebase Auth Domain</span>
              <input
                value={settings.firebase.authDomain}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    firebase: {
                      ...prev.firebase,
                      authDomain: event.target.value,
                      mode: "custom",
                    },
                  }))
                }
                placeholder="your-project.firebaseapp.com"
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>

            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Storage Provider</span>
              <select
                value={settings.storage.provider}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    storage: {
                      ...prev.storage,
                      provider: event.target
                        .value as SuperAdminSettings["storage"]["provider"],
                    },
                  }))
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              >
                <option value="none">None</option>
                <option value="firebase-storage">Firebase Storage</option>
                <option value="s3-compatible">S3 Compatible</option>
                <option value="custom">Custom</option>
              </select>
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-gray-300">Bucket / Container</span>
              <input
                value={settings.storage.bucketOrContainer}
                onChange={(event) =>
                  setSettings((prev) => ({
                    ...prev,
                    storage: {
                      ...prev.storage,
                      bucketOrContainer: event.target.value,
                      mode: "custom",
                    },
                  }))
                }
                placeholder="media-bucket"
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
              />
            </label>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:p-7 space-y-4">
          <h2 className="text-lg font-semibold">Role & Permission Control</h2>
          <div className="space-y-4">
            {settings.roles.map((role, roleIndex) => (
              <div
                key={role.roleName}
                className="rounded-2xl border border-white/10 bg-black/30 p-4"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-300">
                  {role.roleName}
                </p>
                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {(Object.keys(capabilityLabels) as Capability[]).map(
                    (capability) => {
                      const enabled = role.capabilities.includes(capability);

                      return (
                        <label
                          key={capability}
                          className="inline-flex items-center gap-2 text-sm text-gray-300"
                        >
                          <input
                            type="checkbox"
                            checked={enabled}
                            onChange={(event) =>
                              setRoleCapability(
                                roleIndex,
                                capability,
                                event.target.checked,
                              )
                            }
                          />
                          {capabilityLabels[capability]}
                        </label>
                      );
                    },
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:p-7 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">
              Payment Proof Review Queue
            </h2>
            <button
              type="button"
              onClick={async () => {
                if (settings.database.mode !== "custom") {
                  setNotice("Enable custom DB mode first to review proofs.");
                  return;
                }

                setIsProofSyncing(true);

                try {
                  const records = await loadPurchaseProofSubmissions(
                    settings.database,
                  );
                  setPurchaseProofs(records);
                  setNotice("Proof queue synced from database.");
                } catch {
                  setNotice("Failed to sync payment proof queue.");
                } finally {
                  setIsProofSyncing(false);
                }
              }}
              disabled={isProofSyncing}
              className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors disabled:opacity-60"
            >
              {isProofSyncing ? "Syncing..." : "Refresh Queue"}
            </button>
          </div>

          <p className="text-sm text-gray-300">
            Queue mein jo details dikhti hain woh payment confirmation process
            ke liye hoti hain aur sirf authorized owner review ke liye visible
            rehti hain.
          </p>

          {purchaseProofs.length === 0 ? (
            <p className="text-sm text-gray-300">
              No payment proof submissions found yet.
            </p>
          ) : (
            <div className="space-y-3">
              {purchaseProofs.map((proof) => (
                <div
                  key={proof.id}
                  className="rounded-2xl border border-white/10 bg-black/30 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">
                      {proof.planName} • {proof.amountPaid}
                    </p>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${purchaseProofStatusStyles[proof.status]}`}
                    >
                      {proof.status}
                    </span>
                  </div>

                  <div className="grid gap-2 text-sm text-gray-300 md:grid-cols-2">
                    <p>
                      <span className="text-gray-400">Payer:</span>{" "}
                      {proof.payerName}
                    </p>
                    <p>
                      <span className="text-gray-400">WhatsApp:</span>{" "}
                      {proof.whatsappNumber}
                    </p>
                    <p>
                      <span className="text-gray-400">Reference:</span>{" "}
                      {proof.transactionReference}
                    </p>
                    <p>
                      <span className="text-gray-400">Submitted:</span>{" "}
                      {new Date(proof.createdAt).toLocaleString()}
                    </p>
                    {proof.screenshotUrl ? (
                      <p className="md:col-span-2">
                        <span className="text-gray-400">Proof URL:</span>{" "}
                        <a
                          href={proof.screenshotUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 hover:text-white"
                        >
                          Open screenshot
                        </a>
                      </p>
                    ) : null}
                  </div>

                  <label className="space-y-2 text-sm block">
                    <span className="text-gray-300">Owner Note</span>
                    <input
                      value={proofNotes[proof.id] ?? proof.ownerNote}
                      onChange={(event) =>
                        setProofNotes((prev) => ({
                          ...prev,
                          [proof.id]: event.target.value,
                        }))
                      }
                      placeholder="Add verification note"
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2"
                    />
                  </label>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={isProofSyncing}
                      onClick={() =>
                        void handleProofStatusUpdate(proof.id, "approved")
                      }
                      className="px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/30 disabled:opacity-60"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      disabled={isProofSyncing}
                      onClick={() =>
                        void handleProofStatusUpdate(proof.id, "rejected")
                      }
                      className="px-3 py-1.5 rounded-full bg-red-500/20 border border-red-400/30 text-red-200 text-xs font-semibold hover:bg-red-500/30 disabled:opacity-60"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      disabled={isProofSyncing}
                      onClick={() =>
                        void handleProofStatusUpdate(proof.id, "pending")
                      }
                      className="px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-200 text-xs font-semibold hover:bg-amber-500/30 disabled:opacity-60"
                    >
                      Mark Pending
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:p-7">
          <h2 className="text-lg font-semibold">Owner Notes</h2>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            Step 5 completed: download and purchase-proof flow is now connected
            with owner review queue, status updates, and notes.
          </p>
        </section>
      </div>
    </div>
  );
}
