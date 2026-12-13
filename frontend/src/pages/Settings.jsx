import { useState, useEffect } from "react";
import {
  Bell, Building2, Check, ChevronRight, Clock3, Database,
  Globe2, LockKeyhole, Save, ShieldCheck, SlidersHorizontal,
  TriangleAlert, UserRound, Warehouse,
} from "lucide-react";
import { fetchSettings, updateSettings } from "../services/settingService";
import { fetchLOVRoles } from "../services/roleService";

const sections = [
  { id: "general", label: "General", icon: SlidersHorizontal },
  { id: "inventory", label: "Inventory", icon: Warehouse },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "access", label: "Access & Security", icon: LockKeyhole },
  { id: "system", label: "System", icon: Database },
];

function Panel({ children, className = "" }) {
  return (
    <section
      className={`min-w-0 w-full rounded-2xl border border-white/[0.09] bg-[#111214] shadow-[0_12px_36px_rgba(0,0,0,0.16)] ${className}`}
    >
      {children}
    </section>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return <div className="flex items-start gap-3 border-b border-white/[0.07] px-5 py-4 sm:px-6"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#d8ad4d]/15 bg-[#d8ad4d]/[0.10] text-[#e2b64e]"><Icon size={17} /></span><div><h2 className="text-sm font-semibold text-white">{title}</h2><p className="mt-1 text-xs text-zinc-500">{description}</p></div></div>;
}

function Field({ label, hint, children }) {
  return <div className="grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(220px,1.1fr)] sm:items-center sm:gap-6"><div><label className="text-xs font-medium text-zinc-200">{label}</label>{hint && <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{hint}</p>}</div>{children}</div>;
}

function TextInput({ value, onChange, defaultValue, placeholder }) {
  return (
    <input
      {...(
        value !== undefined
          ? { value, onChange }
          : { defaultValue }
      )}
      placeholder={placeholder}
      className="h-10 w-full rounded-lg border border-white/[0.09] bg-[#0b0c0d] px-3 text-xs text-zinc-200 outline-none transition placeholder:text-zinc-600 focus:border-[#b28a32]/70"
    />
  );
}

function Select({ value, onChange, defaultValue, children, disabled }) {
  return (
    <select
      {...(
        value !== undefined
          ? { value, onChange }
          : { defaultValue }
      )}
      disabled={disabled}
      className="h-10 w-full rounded-lg border border-white/[0.09] bg-[#0b0c0d] px-3 text-xs text-zinc-200 outline-none focus:border-[#b28a32]/70 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </select>
  );
}

function Toggle({ label, description, initial = true, checked, onChange }) {
  const isControlled = checked !== undefined;

  const [internalEnabled, setInternalEnabled] = useState(initial);

  const enabled = isControlled ? checked : internalEnabled;

  const handleToggle = () => {
    if (isControlled) {
      onChange?.(!enabled);
    } else {
      setInternalEnabled(!enabled);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between gap-4 py-3">
        <div>
          <p className="text-xs font-medium text-zinc-200">{label}</p>
          {description && (
            <p className="mt-1 text-[11px] text-zinc-500">
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label={label}
          onClick={handleToggle}
          className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? "bg-[#b28a32]" : "bg-zinc-700"
            }`}
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${enabled ? "left-6" : "left-1"
              }`}
          />
        </button>
      </div>
    </>
  );
}

export default function Settings() {
  const [activeSection, setActiveSection] = useState("general");
  const [saved, setSaved] = useState(false);
  const [generalSettings, setGeneralSettings] = useState(null);
  const [inventorySettings, setInventorySettings] = useState(null);
  const [notificationSettings, setNotificationSettings] = useState(null);
  const [accessSettings, setAccessSettings] = useState(null);
  const [systemSettings, setSystemSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [roleOptions, setRoleOptions] = useState([]);

  const handleSettingsChange = (setter, currentSettings, field, value) => {
    setter({
      ...currentSettings,
      [field]: value,
    });
    setSaved(false);
    setSaveError("");
  };

  const saveSettings = async (event) => {
    event.preventDefault();

    if (saving) return;

    let payload;

    if (activeSection === "general" && generalSettings) {
      payload = {
        workspace_name: generalSettings.workspace_name,
        contact_email: generalSettings.contact_email,
        timezone: generalSettings.timezone,
        language: generalSettings.language,
        date_format: generalSettings.date_format,
        currency: generalSettings.currency,
      };
    } else if (activeSection === "inventory" && inventorySettings) {
      payload = {
        sku_prefix: inventorySettings.sku_prefix,
        low_stock_threshold: Number(inventorySettings.low_stock_threshold),
        prevent_negative_stock: inventorySettings.prevent_negative_stock,
        track_stock_movement: inventorySettings.track_stock_movement,
        reservation_expiry_minutes: Number(inventorySettings.reservation_expiry_minutes),
        release_stock_on_cancel: inventorySettings.release_stock_on_cancel,
      };
    } else if (activeSection === "notifications" && notificationSettings) {
      payload = {
        low_stock_alerts: notificationSettings.low_stock_alerts,
        booking_updates: notificationSettings.booking_updates,
        stock_adjustment_summary: notificationSettings.stock_adjustment_summary,
        security_alerts: notificationSettings.security_alerts,
        alert_delivery: notificationSettings.alert_delivery,
      };
    } else if (activeSection === "access" && accessSettings) {
      payload = {
        default_role_id: accessSettings.default_role_id,
        session_timeout_minutes: Number(
          accessSettings.session_timeout_minutes
        ),
        require_two_step_verification:
          accessSettings.require_two_step_verification,
        record_permission_changes:
          accessSettings.record_permission_changes,
      };
    } else if (activeSection === "system" && systemSettings) {
      payload = {
        activity_log_retention_days: Number(
          systemSettings.activity_log_retention_days
        ),
        default_landing_page: systemSettings.default_landing_page,
        show_demo_data: systemSettings.show_demo_data,
      };
    } else {
      return;
    }

    try {
      setSaving(true);
      setSaved(false);
      setSaveError("");

      await updateSettings(payload);

      setSaved(true);

    } catch (err) {
      setSaveError(
        err.response?.data?.detail ||
        "Failed to save workspace settings."
      );
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    async function loadSettings() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchSettings();
        const roles = await fetchLOVRoles();

        if (isMounted) {
          setRoleOptions(roles);

          setGeneralSettings({
            workspace_name: data.workspace_name,
            contact_email: data.contact_email,
            timezone: data.timezone,
            language: data.language,
            date_format: data.date_format,
            currency: data.currency,
          });

          setInventorySettings({
            sku_prefix: data.sku_prefix,
            low_stock_threshold: data.low_stock_threshold,
            prevent_negative_stock: data.prevent_negative_stock,
            track_stock_movement: data.track_stock_movement,
            reservation_expiry_minutes: data.reservation_expiry_minutes,
            release_stock_on_cancel: data.release_stock_on_cancel,
          });

          setNotificationSettings({
            low_stock_alerts: data.low_stock_alerts,
            booking_updates: data.booking_updates,
            stock_adjustment_summary: data.stock_adjustment_summary,
            security_alerts: data.security_alerts,
            alert_delivery: data.alert_delivery,
          });

          setAccessSettings({
            default_role_id: data.default_role_id,
            session_timeout_minutes: data.session_timeout_minutes,
            require_two_step_verification: data.require_two_step_verification,
            record_permission_changes: data.record_permission_changes,
          });

          setSystemSettings({
            activity_log_retention_days: data.activity_log_retention_days,
            default_landing_page: data.default_landing_page,
            show_demo_data: data.show_demo_data,
          });
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.detail ||
            "Failed to load workspace settings."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="min-h-full bg-[#090a0b] px-4 py-5 text-white sm:px-6 sm:py-7 xl:px-8">
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-6 flex flex-col justify-between gap-4 sm:mb-7 sm:flex-row sm:items-end">
          <div><div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d8ad4d]"><span className="h-1.5 w-1.5 rounded-full bg-[#d8ad4d]" />Workspace</div><h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Settings</h1><p className="mt-1.5 text-sm text-zinc-400">Manage your workspace, inventory rules, and access preferences.</p></div>
          <div className="flex items-center gap-2 self-start rounded-xl border border-white/[0.08] bg-[#111214] px-3 py-2 text-[11px] text-zinc-400 sm:self-auto"><span className="h-2 w-2 rounded-full bg-emerald-400" />Changes are saved manually</div>
        </header>

        <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)] xl:gap-5">
          <Panel className="h-fit p-2 lg:sticky lg:top-5">
            <p className="px-3 pb-2 pt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600">Preferences</p>
            {/* Mobile navigation */}
            <div className="lg:hidden">
              <Select
                value={activeSection}
                onChange={(e) => setActiveSection(e.target.value)}
              >
                {sections.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </Select>
            </div>

            {/* Desktop navigation */}
            <nav
              aria-label="Settings sections"
              className="hidden gap-1 lg:flex lg:flex-col"
            >
              {sections.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveSection(id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs transition ${activeSection === id
                      ? "bg-[#d8ad4d]/[0.12] font-medium text-[#e7bd58]"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                    }`}
                >
                  <Icon size={16} />
                  <span className="flex-1">{label}</span>
                  {activeSection === id && <ChevronRight size={14} />}
                </button>
              ))}
            </nav>
            <div className="mt-3 hidden rounded-xl border border-white/[0.06] bg-[#0d0e0f] p-3 lg:block"><div className="flex items-center gap-2 text-[11px] font-medium text-zinc-300"><ShieldCheck size={14} className="text-emerald-400" />Workspace protected</div><p className="mt-1.5 text-[10px] leading-relaxed text-zinc-600">Access is controlled by your assigned role and permissions.</p></div>
          </Panel>

          <form onSubmit={saveSettings} className="min-w-0 space-y-4">
            {activeSection === "general" && (
              <>
                {loading ? (
                  <Panel>
                    <div className="p-6 text-xs text-zinc-400">
                      Loading workspace settings...
                    </div>
                  </Panel>
                ) : error ? (
                  <Panel>
                    <div className="p-6 text-xs text-red-400">
                      {error}
                    </div>
                  </Panel>
                ) : generalSettings && (
                  <>
                    <Panel>
                      <SectionHeading
                        icon={Building2}
                        title="Workspace Profile"
                        description="Basic information used across your StockGuard workspace."
                      />

                      <div className="divide-y divide-white/[0.06] px-5 sm:px-6">
                        <Field label="Workspace name" hint="Shown to members in the application.">
                          <TextInput
                            value={generalSettings.workspace_name}
                            onChange={(e) => setGeneralSettings({
                              ...generalSettings,
                              workspace_name: e.target.value,
                            })}
                          />
                        </Field>

                        <Field label="Contact email" hint="Used for workspace related notices.">
                          <TextInput
                            value={generalSettings.contact_email}
                            onChange={(e) => setGeneralSettings({
                              ...generalSettings,
                              contact_email: e.target.value,
                            })}
                          />
                        </Field>

                        <Field label="Time zone">
                          <Select
                            value={generalSettings.timezone}
                            onChange={(e) => setGeneralSettings({
                              ...generalSettings,
                              timezone: e.target.value,
                            })}
                          >
                            <option value="Asia/Jakarta">Asia/Jakarta (UTC+7)</option>
                            <option value="UTC">UTC</option>
                            <option value="Asia/Singapore">Asia/Singapore (UTC+8)</option>
                          </Select>
                        </Field>

                        <Field label="Language">
                          <Select
                            value={generalSettings.language}
                            onChange={(e) => setGeneralSettings({
                              ...generalSettings,
                              language: e.target.value,
                            })}
                          >
                            <option value="en">English</option>
                            <option value="id">Bahasa Indonesia</option>
                          </Select>
                        </Field>
                      </div>
                    </Panel>

                    <Panel>
                      <SectionHeading
                        icon={Globe2}
                        title="Regional Preferences"
                        description="Formatting preferences for dates, numbers, and inventory reports."
                      />

                      <div className="divide-y divide-white/[0.06] px-5 sm:px-6">
                        <Field label="Date format">
                          <Select
                            value={generalSettings.date_format}
                            onChange={(e) => setGeneralSettings({
                              ...generalSettings,
                              date_format: e.target.value,
                            })}
                          >
                            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                          </Select>
                        </Field>

                        <Field label="Default currency">
                          <Select
                            value={generalSettings.currency}
                            onChange={(e) => setGeneralSettings({
                              ...generalSettings,
                              currency: e.target.value,
                            })}
                          >
                            <option value="IDR">IDR — Indonesian Rupiah</option>
                            <option value="USD">USD — US Dollar</option>
                            <option value="SGD">SGD — Singapore Dollar</option>
                          </Select>
                        </Field>
                      </div>
                    </Panel>
                  </>
                )}
              </>
            )}

            {activeSection === "inventory" && (
              <>
                {loading ? (
                  <Panel>
                    <div className="p-6 text-xs text-zinc-400">
                      Loading inventory settings...
                    </div>
                  </Panel>
                ) : inventorySettings && (
                  <>
                    <Panel>
                      <SectionHeading
                        icon={Warehouse}
                        title="Inventory Defaults"
                        description="Set default behavior for stock tracking and product records."
                      />

                      <div className="divide-y divide-white/[0.06] px-5 sm:px-6">

                        <Field
                          label="Default warehouse"
                          hint="Warehouse management is currently under development."
                        >
                          <div className="space-y-2">
                            <Select defaultValue="" disabled>
                              <option value="">
                                Not configured
                              </option>
                            </Select>
                            <p className="text-[10px] text-amber-400">
                              Warehouse module — Coming soon
                            </p>
                          </div>
                        </Field>

                        <Field
                          label="SKU prefix"
                          hint="Used as a suggested prefix for new product codes."
                        >
                          <TextInput
                            value={inventorySettings.sku_prefix}
                            onChange={(e) =>
                              setInventorySettings({
                                ...inventorySettings,
                                sku_prefix: e.target.value,
                              })
                            }
                          />
                        </Field>

                        <Field
                          label="Low stock threshold"
                          hint="Default minimum quantity used for low stock alerts."
                        >
                          <TextInput
                            value={String(inventorySettings.low_stock_threshold)}
                            onChange={(e) =>
                              setInventorySettings({
                                ...inventorySettings,
                                low_stock_threshold: e.target.value,
                              })
                            }
                          />
                        </Field>

                        <div className="py-2">
                          <Toggle
                            label="Prevent negative stock"
                            description="Block stock movements that exceed available quantity."
                            checked={inventorySettings.prevent_negative_stock}
                            onChange={(checked) =>
                              setInventorySettings({
                                ...inventorySettings,
                                prevent_negative_stock: checked,
                              })
                            }
                          />

                          <Toggle
                            label="Track stock movement history"
                            description="Keep an audit trail for adjustments and transfers."
                            checked={inventorySettings.track_stock_movement}
                            onChange={(checked) =>
                              setInventorySettings({
                                ...inventorySettings,
                                track_stock_movement: checked,
                              })
                            }
                          />
                        </div>
                      </div>
                    </Panel>

                    {/* Reservations & Bookings tetap menggunakan UI lama */}
                    <Panel>
                      <SectionHeading
                        icon={Clock3}
                        title="Reservations & Bookings"
                        description="Defaults for stock reserved by active bookings."
                      />

                      <div className="divide-y divide-white/[0.06] px-5 sm:px-6">

                        <Field
                          label="Reservation expiry"
                          hint="Default time before an unconfirmed reservation expires (minutes)."
                        >
                          <input
                            type="number"
                            min="1"
                            step="1"
                            required
                            value={inventorySettings.reservation_expiry_minutes}
                            onChange={(e) => {
                              setSaved(false);
                              setSaveError("");

                              setInventorySettings({
                                ...inventorySettings,
                                reservation_expiry_minutes:
                                  e.target.value === ""
                                    ? ""
                                    : Number(e.target.value),
                              });
                            }}
                            className="h-10 w-full rounded-lg border border-white/[0.09] bg-[#0b0c0d] px-3 text-xs text-zinc-200 outline-none focus:border-[#b28a32]/70"
                          />
                        </Field>

                        <div className="py-2">
                          <Toggle
                            label="Release stock when booking is cancelled"
                            description="Return reserved quantities to available stock automatically."
                            checked={inventorySettings.release_stock_on_cancel}
                            onChange={(checked) =>
                              setInventorySettings({
                                ...inventorySettings,
                                release_stock_on_cancel: checked,
                              })
                            }
                          />
                        </div>

                      </div>
                    </Panel>
                  </>
                )}
              </>
            )}

            {activeSection === "notifications" && (
              <>
                {loading ? (
                  <Panel>
                    <div className="p-6 text-xs text-zinc-400">
                      Loading notification settings...
                    </div>
                  </Panel>
                ) : error ? (
                  <Panel>
                    <div className="p-6 text-xs text-red-400">
                      {error}
                    </div>
                  </Panel>
                ) : notificationSettings && (
                  <Panel>
                    <SectionHeading
                      icon={Bell}
                      title="Notifications"
                      description="Choose which operational updates this workspace receives."
                    />

                    <div className="divide-y divide-white/[0.06] px-5 sm:px-6">

                      <div className="py-2">
                        <Toggle
                          label="Low stock alerts"
                          description="Notify admins when a product reaches its minimum stock level."
                          checked={notificationSettings.low_stock_alerts}
                          onChange={(checked) =>
                            setNotificationSettings({
                              ...notificationSettings,
                              low_stock_alerts: checked,
                            })
                          }
                        />

                        <Toggle
                          label="Booking updates"
                          description="Notify relevant users when bookings are created or changed."
                          checked={notificationSettings.booking_updates}
                          onChange={(checked) =>
                            setNotificationSettings({
                              ...notificationSettings,
                              booking_updates: checked,
                            })
                          }
                        />

                        <Toggle
                          label="Stock adjustment summary"
                          description="Send a daily summary of manual inventory adjustments."
                          checked={notificationSettings.stock_adjustment_summary}
                          onChange={(checked) =>
                            setNotificationSettings({
                              ...notificationSettings,
                              stock_adjustment_summary: checked,
                            })
                          }
                        />

                        <Toggle
                          label="Security alerts"
                          description="Notify admins about sign-in and permission changes."
                          checked={notificationSettings.security_alerts}
                          onChange={(checked) =>
                            setNotificationSettings({
                              ...notificationSettings,
                              security_alerts: checked,
                            })
                          }
                        />
                      </div>

                      <Field label="Alert delivery">
                        <Select
                          value={notificationSettings.alert_delivery}
                          onChange={(e) =>
                            setNotificationSettings({
                              ...notificationSettings,
                              alert_delivery: e.target.value,
                            })
                          }
                        >
                          <option value="IN_APP">In-app notifications</option>
                          <option value="EMAIL">Email</option>
                          <option value="BOTH">In-app and email</option>
                        </Select>
                      </Field>

                    </div>
                  </Panel>
                )}
              </>
            )}

            {activeSection === "access" && (
              <>
                {loading ? (
                  <Panel>
                    <div className="p-6 text-xs text-zinc-400">
                      Loading access settings...
                    </div>
                  </Panel>
                ) : error ? (
                  <Panel>
                    <div className="p-6 text-xs text-red-400">
                      {error}
                    </div>
                  </Panel>
                ) : accessSettings && (
                  <>
                    <Panel>
                      <SectionHeading
                        icon={LockKeyhole}
                        title="Access & Security"
                        description="Workspace security defaults and role based access settings."
                      />

                      <div className="divide-y divide-white/[0.06] px-5 sm:px-6">
                        <Field
                          label="Default role for new users"
                          hint="New invitations receive this role unless changed by an administrator."
                        >
                          <Select
                            value={accessSettings.default_role_id ?? ""}
                            onChange={(e) =>
                              setAccessSettings({
                                ...accessSettings,
                                default_role_id: e.target.value || null,
                              })
                            }
                          >
                            <option value="">Select default role</option>
                            {roleOptions.map((role) => (
                              <option key={role.id} value={role.id}>
                                {role.name.charAt(0).toUpperCase() +
                                  role.name.slice(1).toLowerCase()}
                              </option>
                            ))}
                          </Select>
                        </Field>

                        <Field
                          label="Session timeout"
                          hint="Automatically expire inactive sessions after this duration."
                        >
                          <Select
                            value={String(accessSettings.session_timeout_minutes)}
                            onChange={(e) =>
                              setAccessSettings({
                                ...accessSettings,
                                session_timeout_minutes: Number(e.target.value),
                              })
                            }
                          >
                            <option value="30">30 minutes</option>
                            <option value="60">1 hour</option>
                            <option value="240">4 hours</option>
                            <option value="480">8 hours</option>
                            <option value="1440">24 hours</option>
                          </Select>
                        </Field>

                        <div className="py-2">
                          <Toggle
                            label="Require two-step verification"
                            description="Require an additional verification step for workspace admins."
                            checked={accessSettings.require_two_step_verification}
                            onChange={(checked) =>
                              setAccessSettings({
                                ...accessSettings,
                                require_two_step_verification: checked,
                              })
                            }
                          />

                          <Toggle
                            label="Record permission changes"
                            description="Include role and permission updates in the audit log."
                            checked={accessSettings.record_permission_changes}
                            onChange={(checked) =>
                              setAccessSettings({
                                ...accessSettings,
                                record_permission_changes: checked,
                              })
                            }
                          />
                        </div>
                      </div>
                    </Panel>

                    <Panel className="border-amber-500/15">
                      <div className="flex gap-3 p-4 sm:p-5">
                        <TriangleAlert
                          size={17}
                          className="mt-0.5 shrink-0 text-amber-400"
                        />
                        <div>
                          <p className="text-xs font-medium text-amber-200">
                            Review role assignments regularly
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                            Use the Roles and Permissions pages to grant only the access
                            each team member needs.
                          </p>
                        </div>
                      </div>
                    </Panel>
                  </>
                )}
              </>
            )}

            {activeSection === "system" && (
              <>
                {loading ? (
                  <Panel>
                    <div className="p-6 text-xs text-zinc-400">
                      Loading system settings...
                    </div>
                  </Panel>
                ) : error ? (
                  <Panel>
                    <div className="p-6 text-xs text-red-400">
                      {error}
                    </div>
                  </Panel>
                ) : systemSettings && (
                  <>
                    <Panel>
                      <SectionHeading
                        icon={Database}
                        title="System Preferences"
                        description="General application behavior and data retention defaults."
                      />

                      <div className="divide-y divide-white/[0.06] px-5 sm:px-6">
                        <Field
                          label="Activity log retention"
                          hint="How long audit and activity records are kept."
                        >
                          <Select
                            value={String(systemSettings.activity_log_retention_days)}
                            onChange={(e) =>
                              setSystemSettings({
                                ...systemSettings,
                                activity_log_retention_days: Number(e.target.value),
                              })
                            }
                          >
                            <option value="90">90 days</option>
                            <option value="180">180 days</option>
                            <option value="365">1 year</option>
                          </Select>
                        </Field>

                        <Field label="Default landing page">
                          <Select
                            value={systemSettings.default_landing_page}
                            onChange={(e) =>
                              setSystemSettings({
                                ...systemSettings,
                                default_landing_page: e.target.value,
                              })
                            }
                          >
                            <option value="dashboard">Dashboard</option>
                            <option value="products">Products</option>
                            <option value="stock">Stock Overview</option>
                          </Select>
                        </Field>

                        <div className="py-2">
                          <Toggle
                            label="Show demo data indicators"
                            description="Identify illustrative values while the workspace uses sample data."
                            checked={systemSettings.show_demo_data}
                            onChange={(checked) =>
                              setSystemSettings({
                                ...systemSettings,
                                show_demo_data: checked,
                              })
                            }
                          />
                        </div>
                      </div>
                    </Panel>

                    <Panel>
                      <div className="flex items-start gap-3 p-5 sm:p-6">
                        <UserRound
                          size={17}
                          className="mt-0.5 text-zinc-500"
                        />
                        <div>
                          <p className="text-xs font-medium text-zinc-200">
                            StockGuard Admin Console
                          </p>
                          <p className="mt-1 text-[11px] text-zinc-500">
                            Frontend settings frame · Version 1.0.0 · Sample configuration
                          </p>
                        </div>
                      </div>
                    </Panel>
                  </>
                )}
              </>
            )}


            <div className="sticky bottom-3 flex flex-col items-stretch gap-3 rounded-xl border border-white/[0.08] bg-[#111214]/95 p-3 shadow-xl backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-4">
              <p className="min-w-0 break-words text-[11px] text-zinc-500">
                {saveError
                  ? saveError
                  : saved
                    ? "Changes saved successfully."
                    : "Changes are not saved yet."}
              </p>

              <button
                type="submit"
                disabled={saving || loading ||
                  (activeSection === "general" && !generalSettings) ||
                  (activeSection === "inventory" && !inventorySettings) ||
                  (activeSection === "notifications" && !notificationSettings) ||
                  (activeSection === "access" && !accessSettings) ||
                  (activeSection === "system" && !systemSettings) ||
                  !["general", "inventory", "notifications", "access", "system"].includes(activeSection)
                }
                className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#c49a3a] px-4 text-xs font-semibold text-[#17130a] transition hover:bg-[#dfb64e] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {saved ? <Check size={15} /> : <Save size={15} />}

                {saving
                  ? "Saving..."
                  : saved
                    ? "Saved"
                    : "Save changes"}
              </button>
            </div>

          </form>
        </div>
        <footer className="mt-5 flex items-center justify-between gap-2 pb-2 text-[10px] text-zinc-600"><span className="flex items-center gap-1.5"><ShieldCheck size={12} />StockGuard Settings</span><span>Created by : Khairil Anwar</span></footer>
      </div>
    </main>
  );
}
