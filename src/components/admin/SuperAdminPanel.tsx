import { useMemo, useState } from "react";
import {
  SUPER_ADMIN_SETTINGS_STORAGE_KEY,
  defaultSuperAdminSettings,
} from "../../config/integrations";
import { getApiServiceStatus } from "../../services/apiService";
import { getAuthServiceStatus } from "../../services/authService";
import { getDatabaseServiceStatus } from "../../services/databaseService";
import { getStorageServiceStatus } from "../../services/storageService";
import { getUserManagementStatus } from "../../services/userManagementService";
import { Capability, SuperAdminSettings } from "../../types/superAdmin";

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

function loadSettings(): SuperAdminSettings {
  try {
    const raw = localStorage.getItem(SUPER_ADMIN_SETTINGS_STORAGE_KEY);

    if (!raw) {
      return defaultSuperAdminSettings;
    }

    const parsed = JSON.parse(raw) as SuperAdminSettings;

    return {
      ...defaultSuperAdminSettings,
      ...parsed,
      website: { ...defaultSuperAdminSettings.website, ...parsed.website },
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
  } catch {
    return defaultSuperAdminSettings;
  }
}

export function SuperAdminPanel({ onExit }: SuperAdminPanelProps) {
  const [settings, setSettings] = useState<SuperAdminSettings>(loadSettings);
  const [notice, setNotice] = useState(
    "No external backend is connected. This panel stores configuration locally only.",
  );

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

  const saveLocally = () => {
    localStorage.setItem(
      SUPER_ADMIN_SETTINGS_STORAGE_KEY,
      JSON.stringify(settings, null, 2),
    );
    setNotice("Saved locally. No third-party backend calls were made.");
  };

  const resetToDefaults = () => {
    localStorage.setItem(
      SUPER_ADMIN_SETTINGS_STORAGE_KEY,
      JSON.stringify(defaultSuperAdminSettings, null, 2),
    );
    setSettings(defaultSuperAdminSettings);
    setNotice("Reset complete. Integrations remain disconnected by default.");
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
                This panel is backend-independent by design and does not connect
                to any previous owner services, API keys, or databases.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={saveLocally}
                className="px-4 py-2 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-100 transition-colors"
              >
                Save
              </button>
              <button
                onClick={exportJson}
                className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors"
              >
                Export JSON
              </button>
              <button
                onClick={resetToDefaults}
                className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition-colors"
              >
                Reset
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
                <option value="firestore">Firestore</option>
                <option value="postgres">PostgreSQL</option>
                <option value="mysql">MySQL</option>
                <option value="mongodb">MongoDB</option>
                <option value="custom">Custom</option>
              </select>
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

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:p-7">
          <h2 className="text-lg font-semibold">Owner Notes</h2>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            This implementation intentionally does not connect to any hidden
            backend, payment API, previous owner database, or external auth
            flow. It prepares clean integration points so you can attach your
            own Firebase, Firestore, Authentication, API, and server stack when
            ready.
          </p>
        </section>
      </div>
    </div>
  );
}
