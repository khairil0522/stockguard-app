import { useState } from "react";
import {
  Bell, Building2, Check, ChevronRight, Clock3, Database,
  Globe2, LockKeyhole, Save, ShieldCheck, SlidersHorizontal,
  TriangleAlert, UserRound, Warehouse,
} from "lucide-react";

const sections = [
  { id: "general", label: "General", icon: SlidersHorizontal },
  { id: "inventory", label: "Inventory", icon: Warehouse },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "access", label: "Access & Security", icon: LockKeyhole },
  { id: "system", label: "System", icon: Database },
];

function Panel({ children, className = "" }) {
  return <section className={`rounded-2xl border border-white/[0.09] bg-[#111214] shadow-[0_12px_36px_rgba(0,0,0,0.16)] ${className}`}>{children}</section>;
}

function SectionHeading({ icon: Icon, title, description }) {
  return <div className="flex items-start gap-3 border-b border-white/[0.07] px-5 py-4 sm:px-6"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#d8ad4d]/15 bg-[#d8ad4d]/[0.10] text-[#e2b64e]"><Icon size={17} /></span><div><h2 className="text-sm font-semibold text-white">{title}</h2><p className="mt-1 text-xs text-zinc-500">{description}</p></div></div>;
}

function Field({ label, hint, children }) {
  return <div className="grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(220px,1.1fr)] sm:items-center sm:gap-6"><div><label className="text-xs font-medium text-zinc-200">{label}</label>{hint && <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{hint}</p>}</div>{children}</div>;
}

function TextInput({ defaultValue, placeholder }) {
  return <input defaultValue={defaultValue} placeholder={placeholder} className="h-10 w-full rounded-lg border border-white/[0.09] bg-[#0b0c0d] px-3 text-xs text-zinc-200 outline-none transition placeholder:text-zinc-600 focus:border-[#b28a32]/70" />;
}

function Select({ defaultValue, children }) {
  return <select defaultValue={defaultValue} className="h-10 w-full rounded-lg border border-white/[0.09] bg-[#0b0c0d] px-3 text-xs text-zinc-200 outline-none focus:border-[#b28a32]/70">{children}</select>;
}

function Toggle({ label, description, initial = true }) {
  const [enabled, setEnabled] = useState(initial);
  return <div className="flex items-center justify-between gap-4 py-3"><div><p className="text-xs font-medium text-zinc-200">{label}</p>{description && <p className="mt-1 text-[11px] text-zinc-500">{description}</p>}</div><button type="button" role="switch" aria-checked={enabled} aria-label={label} onClick={() => setEnabled(!enabled)} className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? "bg-[#b28a32]" : "bg-zinc-700"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${enabled ? "left-6" : "left-1"}`} /></button></div>;
}

export default function Settings() {
  const [activeSection, setActiveSection] = useState("general");
  const [saved, setSaved] = useState(false);

  const saveSettings = (event) => {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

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
            <nav aria-label="Settings sections" className="flex gap-1 overflow-x-auto lg:flex-col">
              {sections.map(({ id, label, icon: Icon }) => <button key={id} type="button" onClick={() => setActiveSection(id)} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs transition lg:w-full ${activeSection === id ? "bg-[#d8ad4d]/[0.12] font-medium text-[#e7bd58]" : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"}`}><Icon size={16} /><span className="flex-1">{label}</span>{activeSection === id && <ChevronRight size={14} className="hidden lg:block" />}</button>)}
            </nav>
            <div className="mt-3 hidden rounded-xl border border-white/[0.06] bg-[#0d0e0f] p-3 lg:block"><div className="flex items-center gap-2 text-[11px] font-medium text-zinc-300"><ShieldCheck size={14} className="text-emerald-400" />Workspace protected</div><p className="mt-1.5 text-[10px] leading-relaxed text-zinc-600">Access is controlled by your assigned role and permissions.</p></div>
          </Panel>

          <form onSubmit={saveSettings} className="min-w-0 space-y-4">
            {activeSection === "general" && <>
              <Panel><SectionHeading icon={Building2} title="Workspace Profile" description="Basic information used across your StockGuard workspace." /><div className="divide-y divide-white/[0.06] px-5 sm:px-6"><Field label="Workspace name" hint="Shown to members in the application."><TextInput defaultValue="StockGuard Warehouse" /></Field><Field label="Contact email" hint="Used for workspace related notices."><TextInput defaultValue="admin@stockguard.local" /></Field><Field label="Time zone"><Select defaultValue="Asia/Jakarta"><option value="Asia/Jakarta">Asia/Jakarta (UTC+7)</option><option value="UTC">UTC</option><option value="Asia/Singapore">Asia/Singapore (UTC+8)</option></Select></Field><Field label="Language"><Select defaultValue="en"><option value="en">English</option><option value="id">Bahasa Indonesia</option></Select></Field></div></Panel>
              <Panel><SectionHeading icon={Globe2} title="Regional Preferences" description="Formatting preferences for dates, numbers, and inventory reports." /><div className="divide-y divide-white/[0.06] px-5 sm:px-6"><Field label="Date format"><Select defaultValue="dmy"><option value="dmy">DD/MM/YYYY</option><option value="mdy">MM/DD/YYYY</option><option value="ymd">YYYY-MM-DD</option></Select></Field><Field label="Default currency"><Select defaultValue="IDR"><option value="IDR">IDR — Indonesian Rupiah</option><option value="USD">USD — US Dollar</option><option value="SGD">SGD — Singapore Dollar</option></Select></Field></div></Panel>
            </>}

            {activeSection === "inventory" && <>
              <Panel><SectionHeading icon={Warehouse} title="Inventory Defaults" description="Set default behavior for stock tracking and product records." /><div className="divide-y divide-white/[0.06] px-5 sm:px-6"><Field label="Default warehouse" hint="Applied when creating a stock record without a selected location."><Select defaultValue="main"><option value="main">Main Warehouse — Jakarta</option><option value="surabaya">Surabaya Storage</option></Select></Field><Field label="SKU prefix" hint="Used as a suggested prefix for new product codes."><TextInput defaultValue="PRD" /></Field><Field label="Low stock threshold" hint="Default minimum quantity used for low stock alerts."><TextInput defaultValue="10" /></Field><div className="py-2"><Toggle label="Prevent negative stock" description="Block stock movements that exceed available quantity." /><Toggle label="Track stock movement history" description="Keep an audit trail for adjustments and transfers." /></div></div></Panel>
              <Panel><SectionHeading icon={Clock3} title="Reservations & Bookings" description="Defaults for stock reserved by active bookings." /><div className="divide-y divide-white/[0.06] px-5 sm:px-6"><Field label="Reservation expiry" hint="Default time before an unconfirmed reservation expires."><Select defaultValue="24"><option value="12">12 hours</option><option value="24">24 hours</option><option value="48">48 hours</option></Select></Field><div className="py-2"><Toggle label="Release stock when booking is cancelled" description="Return reserved quantities to available stock automatically." /></div></div></Panel>
            </>}

            {activeSection === "notifications" && <Panel><SectionHeading icon={Bell} title="Notifications" description="Choose which operational updates this workspace receives." /><div className="divide-y divide-white/[0.06] px-5 sm:px-6"><div className="py-2"><Toggle label="Low stock alerts" description="Notify admins when a product reaches its minimum stock level." /><Toggle label="Booking updates" description="Notify relevant users when bookings are created or changed." /><Toggle label="Stock adjustment summary" description="Send a daily summary of manual inventory adjustments." /><Toggle label="Security alerts" description="Notify admins about sign-in and permission changes." initial={false} /></div><Field label="Alert delivery"><Select defaultValue="in_app"><option value="in_app">In-app notifications</option><option value="email">Email</option><option value="both">In-app and email</option></Select></Field></div></Panel>}

            {activeSection === "access" && <>
              <Panel><SectionHeading icon={LockKeyhole} title="Access & Security" description="Workspace security defaults and role based access settings." /><div className="divide-y divide-white/[0.06] px-5 sm:px-6"><Field label="Default role for new users" hint="New invitations receive this role unless changed by an administrator."><Select defaultValue="viewer"><option value="viewer">Viewer</option><option value="staff">Staff</option><option value="manager">Manager</option></Select></Field><Field label="Session timeout"><Select defaultValue="8"><option value="4">4 hours</option><option value="8">8 hours</option><option value="24">24 hours</option></Select></Field><div className="py-2"><Toggle label="Require two-step verification" description="Require an additional verification step for workspace admins." initial={false} /><Toggle label="Record permission changes" description="Include role and permission updates in the audit log." /></div></div></Panel>
              <Panel className="border-amber-500/15"><div className="flex gap-3 p-4 sm:p-5"><TriangleAlert size={17} className="mt-0.5 shrink-0 text-amber-400" /><div><p className="text-xs font-medium text-amber-200">Review role assignments regularly</p><p className="mt-1 text-[11px] leading-relaxed text-zinc-500">Use the Roles and Permissions pages to grant only the access each team member needs.</p></div></div></Panel>
            </>}

            {activeSection === "system" && <>
              <Panel><SectionHeading icon={Database} title="System Preferences" description="General application behavior and data retention defaults." /><div className="divide-y divide-white/[0.06] px-5 sm:px-6"><Field label="Activity log retention" hint="How long audit and activity records are kept."><Select defaultValue="365"><option value="90">90 days</option><option value="180">180 days</option><option value="365">1 year</option></Select></Field><Field label="Default landing page"><Select defaultValue="dashboard"><option value="dashboard">Dashboard</option><option value="products">Products</option><option value="stock">Stock Overview</option></Select></Field><div className="py-2"><Toggle label="Show demo data indicators" description="Identify illustrative values while the workspace uses sample data." /></div></div></Panel>
              <Panel><div className="flex items-start gap-3 p-5 sm:p-6"><UserRound size={17} className="mt-0.5 text-zinc-500" /><div><p className="text-xs font-medium text-zinc-200">StockGuard Admin Console</p><p className="mt-1 text-[11px] text-zinc-500">Frontend settings frame · Version 1.0.0 · Sample configuration</p></div></div></Panel>
            </>}

            <div className="sticky bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111214]/95 p-3 shadow-xl backdrop-blur sm:px-4"><p className="text-[11px] text-zinc-500">Settings shown here use local demo values.</p><button type="submit" className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#c49a3a] px-4 text-xs font-semibold text-[#17130a] transition hover:bg-[#dfb64e]">{saved ? <Check size={15} /> : <Save size={15} />}{saved ? "Saved" : "Save changes"}</button></div>
          </form>
        </div>
        <footer className="mt-5 flex items-center justify-between gap-2 pb-2 text-[10px] text-zinc-600"><span className="flex items-center gap-1.5"><ShieldCheck size={12} />StockGuard Settings</span><span>Created by : Khairil Anwar</span></footer>
      </div>
    </main>
  );
}
