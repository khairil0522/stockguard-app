import { useState } from "react";
import {
Activity,
ArrowDown,
ArrowRight,
ArrowUp,
ArrowUpRight,
Bell,
Boxes,
CalendarDays,
ChevronDown,
Clock3,
Database,
HardDrive,
Layers3,
Package,
RefreshCw,
ShieldCheck,
TriangleAlert,
UserRoundPlus,
ArrowLeftRight,
} from "lucide-react";

const inventoryStats = [
  { title: "Total Products", value: "1,248", change: "+3.4%", trend: "up", icon: Package, note: "vs. last month" },
  { title: "Total Stock (On Hand)", value: "68,320", change: "+5.7%", trend: "up", icon: Layers3, note: "units across all products" },
  { title: "Reserved Stock", value: "4,910", change: "0.0%", trend: "flat", icon: Boxes, note: "from active bookings" },
  { title: "Low Stock Items", value: "27", change: "+12.5%", trend: "down", icon: TriangleAlert, note: "need attention" },
];

const movementData = [
  { day: "Oct 24", incoming: 3.7, outgoing: 1.2 },
  { day: "Oct 27", incoming: 5.0, outgoing: 2.4 },
  { day: "Oct 30", incoming: 3.5, outgoing: 1.8 },
  { day: "Nov 2", incoming: 6.8, outgoing: 2.3 },
  { day: "Nov 5", incoming: 3.0, outgoing: 1.8 },
  { day: "Nov 8", incoming: 4.7, outgoing: 3.1 },
  { day: "Nov 11", incoming: 8.0, outgoing: 3.8 },
  { day: "Nov 14", incoming: 3.5, outgoing: 2.5 },
  { day: "Nov 17", incoming: 6.1, outgoing: 3.9 },
  { day: "Nov 20", incoming: 8.2, outgoing: 2.9 },
];

const lowStockItems = [
  { sku: "PRD-001", name: "Mechanical Keyboard", stock: 5, minimum: 20 },
  { sku: "PRD-014", name: "USB-C Hub", stock: 8, minimum: 25 },
  { sku: "PRD-021", name: "Laptop Stand", stock: 10, minimum: 20 },
  { sku: "PRD-033", name: "Wireless Mouse", stock: 12, minimum: 30 },
  { sku: "PRD-047", name: "Webcam FHD", stock: 15, minimum: 30 },
];

const activities = [
  { time: "Nov 20, 2026 14:28", actor: "Khairil Anwar", action: "UPDATE", entity: "Product", description: "Updated product status (SKU: PRD-001)", color: "blue", icon: Package },
  { time: "Nov 20, 2026 14:10", actor: "Yunita S.", action: "ADJUST", entity: "Inventory", description: "Increased stock +200 (SKU: PRD-014)", color: "green", icon: ArrowLeftRight },
  { time: "Nov 20, 2026 13:46", actor: "System", action: "BOOKING", entity: "Booking", description: "Created reservation (ID: BK-20261120-001)", color: "purple", icon: CalendarDays },
];

const services = [
  { name: "API", detail: "Operational", latency: "42 ms", icon: Activity },
  { name: "Database", detail: "Operational", latency: "18 ms", icon: Database },
  { name: "Redis", detail: "Operational", latency: "6 ms", icon: Layers3 },
  { name: "Storage", detail: "Operational", latency: "Healthy", icon: HardDrive },
  { name: "Scheduler", detail: "Operational", latency: "On time", icon: Clock3 },
];

const performance = {
  Daily: { label: "Today", total: "486", change: "+8.2%", best: "Mechanical Keyboard", bars: [36, 52, 43, 68, 57, 78, 62, 88, 72, 96, 74, 60] },
  Weekly: { label: "This week", total: "2,940", change: "+12.6%", best: "Wireless Mouse", bars: [42, 58, 49, 74, 66, 85, 71] },
  Monthly: { label: "This month", total: "12,480", change: "+6.1%", best: "USB-C Hub", bars: [48, 62, 54, 70, 64, 82, 76, 92, 68, 84, 72, 96] },
  Yearly: { label: "This year", total: "146,820", change: "+18.4%", best: "Laptop Stand", bars: [30, 42, 38, 56, 49, 63, 58, 72, 66, 81, 75, 96] },
};

const quickActions = [
  { label: "Add Product", icon: Package },
  { label: "Adjust Stock", icon: ArrowLeftRight },
  { label: "Create Booking", icon: CalendarDays },
  { label: "Add User", icon: UserRoundPlus },
];

function Panel({ className = "", children }) {
  return <section className={`rounded-2xl border border-white/[0.09] bg-[#111214] shadow-[0_12px_36px_rgba(0,0,0,0.16)] ${className}`}>{children}</section>;
}

function PanelHeading({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-6 sm:pt-6">
      <div>
        <h2 className="text-sm font-semibold tracking-tight text-white sm:text-base">{title}</h2>
        {subtitle && <p className="mt-1 text-xs text-zinc-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

const Dashboard = () => {
  const [period, setPeriod] = useState("Weekly");
  const selectedPerformance = performance[period];

  return (
    <main className="min-h-full bg-[#090a0b] px-4 py-5 text-white sm:px-6 sm:py-7 xl:px-8">
      <div className="mx-auto max-w-[1600px]">
        <header className="mb-6 flex flex-col justify-between gap-5 sm:mb-7 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d8ad4d]"><span className="h-1.5 w-1.5 rounded-full bg-[#d8ad4d]" />Dashboard</div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Inventory Overview</h1>
            <p className="mt-1.5 text-sm text-zinc-400">Monitor stock, movements, and reservations in real-time.</p>
          </div>
          <div className="flex w-full items-center gap-2 self-start sm:w-auto sm:self-auto">
            <button type="button" aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[#111214] text-zinc-400 hover:text-white"><Bell size={17} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#e1b44f]" /></button>
            <button type="button" className="flex h-10 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111214] px-2.5 text-xs text-zinc-300 hover:border-[#806522] sm:flex-none sm:px-3"><CalendarDays size={15} className="text-zinc-500" />Last 30 Days<ChevronDown size={14} className="text-zinc-500" /></button>
            <button type="button" aria-label="Refresh dashboard" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[#111214] text-zinc-400 hover:border-[#806522] hover:text-[#e0b44e]"><RefreshCw size={15} /></button>
          </div>
        </header>

        <section aria-label="Inventory overview metrics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
          {inventoryStats.map(({ title, value, change, trend, icon: Icon, note }) => (
            <article key={title} className="rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#151516] to-[#101113] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#d8ad4d]/15 bg-[#d8ad4d]/[0.12] text-[#e2b64e]"><Icon size={22} strokeWidth={1.8} /></div>
                <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold ${trend === "flat" ? "bg-[#d8ad4d]/10 text-[#e1bd72]" : trend === "down" ? "bg-red-500/10 text-red-300" : "bg-emerald-500/10 text-emerald-300"}`}>
                  {trend === "down" ? <ArrowUpRight size={13} /> : trend === "flat" ? <ArrowRight size={13} /> : <ArrowUpRight size={13} />}{change}
                </span>
              </div>
              <p className="mt-4 text-xs font-medium text-zinc-400">{title}</p>
              <div className="mt-1 flex items-end justify-between gap-2"><p className="text-2xl font-semibold tracking-tight sm:text-[27px]">{value}</p><p className="pb-1 text-[10px] text-zinc-600">{note}</p></div>
            </article>
          ))}
        </section>

        <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <Panel className="overflow-hidden">
            <PanelHeading title="Stock Movement" subtitle="Incoming and outgoing stock over the last 30 days" action={<div className="flex shrink-0 items-center gap-3 text-[10px] text-zinc-400 sm:gap-4 sm:text-xs"><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#d4a638]" />Increase (IN)</span><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#797889]" />Decrease (OUT)</span></div>} />
            <div className="px-3 pb-4 pt-5 sm:px-6 sm:pb-5">
              <div className="relative flex h-52 gap-2 sm:h-56 sm:gap-3">
                <div className="absolute inset-0 flex flex-col justify-between pb-7 pt-1 text-[10px] text-zinc-600">{["10,000", "8,000", "6,000", "4,000", "2,000", "0"].map((v, i) => <div key={v} className="relative flex items-center"><span className="w-10 shrink-0 text-right sm:w-12">{v}</span><span className="ml-2 h-px flex-1 border-t border-dashed border-white/[0.07]" /></div>)}</div>
                <div className="relative ml-12 flex flex-1 items-end justify-between gap-1 pb-7 sm:ml-14 sm:gap-2">
                  {movementData.map((point) => <div key={point.day} className="relative flex h-full min-w-0 flex-1 items-end justify-center gap-[3px] sm:gap-1"><div title={`Increase: ${point.incoming * 1000}`} className="w-[42%] max-w-5 rounded-t-[4px] bg-gradient-to-t from-[#a4771c] to-[#e0b64f] transition hover:brightness-125" style={{ height: `${point.incoming * 10}%` }} /><div title={`Decrease: ${point.outgoing * 1000}`} className="w-[42%] max-w-5 rounded-t-[4px] bg-gradient-to-t from-[#555360] to-[#888695] transition hover:brightness-125" style={{ height: `${point.outgoing * 10}%` }} /><span className="absolute -bottom-6 whitespace-nowrap text-[8px] text-zinc-500 sm:text-[9px]">{point.day}</span></div>)}
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/[0.06] pt-3 text-[11px] text-zinc-500"><span>Total movements: <b className="font-medium text-zinc-300">1,426</b></span><span className="flex items-center gap-1"><ArrowUp size={12} className="text-emerald-400" />Increase: <b className="font-medium text-zinc-300">892</b></span><span className="flex items-center gap-1"><ArrowDown size={12} className="text-red-400" />Decrease: <b className="font-medium text-zinc-300">534</b></span></div>
            </div>
          </Panel>

          <Panel className="overflow-hidden">
            <PanelHeading title="Low Stock Items" subtitle="Products below their minimum stock level" action={<button type="button" className="flex items-center gap-1 text-xs font-medium text-[#e0b44e] hover:text-[#f6d27d]">View All<ArrowRight size={14} /></button>} />
            <div className="overflow-x-auto px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
              <table className="w-full min-w-[650px] text-left text-xs">
                <thead><tr className="bg-white/[0.045] text-zinc-400"><th className="rounded-l-lg px-3 py-2.5 font-medium">SKU</th><th className="px-3 py-2.5 font-medium">Product Name</th><th className="px-3 py-2.5 text-center font-medium">On Hand</th><th className="rounded-r-lg px-3 py-2.5 text-center font-medium">Min. Stock</th></tr></thead>
                <tbody>{lowStockItems.map((item) => <tr key={item.sku} className="border-b border-white/[0.055] last:border-0"><td className="px-3 py-3 text-zinc-400">{item.sku}</td><td className="px-3 py-3 font-medium text-zinc-200">{item.name}</td><td className="px-3 py-3 text-center"><span className={`inline-flex min-w-10 justify-center rounded-lg px-2 py-1 font-semibold ${item.stock < 10 ? "bg-red-500/15 text-red-300" : "bg-[#d8ad4d]/15 text-[#e5bd5d]"}`}>{item.stock}</span></td><td className="px-3 py-3 text-center text-zinc-400">{item.minimum}</td></tr>)}</tbody>
              </table>
            </div>
          </Panel>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Panel>
            <PanelHeading title="Quick Actions" subtitle="Common tasks, ready when you are" />
            <div className="grid grid-cols-2 gap-2.5 p-4 pt-4 lg:grid-cols-4 lg:gap-3 lg:px-5 lg:pb-5">
              {quickActions.map(({ label, icon: Icon }) => <button key={label} type="button" className="group flex min-h-[104px] flex-col items-center justify-center gap-3 rounded-xl border border-white/[0.08] bg-[#151617] px-2 py-4 text-center transition hover:border-[#b28a32]/50 hover:bg-[#1b1914]"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#d8ad4d]/10 text-[#e2b64e] transition group-hover:bg-[#d8ad4d]/20"><Icon size={21} strokeWidth={1.8} /></span><span className="text-xs font-medium text-zinc-300 group-hover:text-white">{label}</span></button>)}
            </div>
          </Panel>

          <Panel className="overflow-hidden">
            <PanelHeading title="Recent Activities" subtitle="Latest actions across your workspace" action={<button type="button" className="flex items-center gap-1 text-xs font-medium text-[#e0b44e] hover:text-[#f6d27d]">View All<ArrowRight size={14} /></button>} />
            <div className="overflow-x-auto px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
              <table className="w-full min-w-[650px] text-left text-xs">
                <thead><tr className="bg-white/[0.045] text-zinc-400"><th className="rounded-l-lg px-3 py-2.5 font-medium">Time</th><th className="px-3 py-2.5 font-medium">Actor</th><th className="px-3 py-2.5 font-medium">Action</th><th className="px-3 py-2.5 font-medium">Entity</th><th className="rounded-r-lg px-3 py-2.5 font-medium">Description</th></tr></thead>
                <tbody>{activities.map(({ time, actor, action, entity, description, color, icon: Icon }) => <tr key={time} className="border-b border-white/[0.055] last:border-0"><td className="whitespace-nowrap px-3 py-3 text-zinc-400">{time}</td><td className="whitespace-nowrap px-3 py-3"><span className="flex items-center gap-2 text-zinc-300"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#d8ad4d]/15 text-[#e2b64e]"><Icon size={12} /></span>{actor}</span></td><td className="px-3 py-3"><span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${color === "blue" ? "bg-blue-500/15 text-blue-300" : color === "green" ? "bg-emerald-500/15 text-emerald-300" : "bg-violet-500/15 text-violet-300"}`}>{action}</span></td><td className="px-3 py-3 text-zinc-300">{entity}</td><td className="whitespace-nowrap px-3 py-3 text-zinc-400">{description}</td></tr>)}</tbody>
              </table>
            </div>
          </Panel>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-4">
          <Panel>
            <PanelHeading title="Application Health" subtitle="Live service indicators · illustrative demo data" action={<span className="flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/[0.08] px-2.5 py-1 text-[10px] font-medium text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />All Systems Operational</span>} />
            <div className="grid grid-cols-1 gap-2 p-4 pt-4 sm:grid-cols-2 sm:px-5 sm:pb-5 xl:grid-cols-3 2xl:grid-cols-5">{services.map(({ name, detail, latency, icon: Icon }) => <div key={name} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#151617] p-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-300"><Icon size={17} /></div><div className="min-w-0 flex-1"><p className="text-xs font-medium text-zinc-200">{name}</p><p className="mt-0.5 text-[10px] text-emerald-400">{detail}</p></div><span className="text-[10px] text-zinc-500">{latency}</span></div>)}</div>
          </Panel>

          <Panel>
            <div className="flex flex-wrap items-start justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6"><div><h2 className="text-sm font-semibold tracking-tight text-white sm:text-base">Product Performance</h2><p className="mt-1 text-xs text-zinc-500">Top product activity by period · demo data</p></div><div className="flex max-w-full flex-wrap rounded-lg border border-white/[0.08] bg-[#0d0e0f] p-0.5">{Object.keys(performance).map((item) => <button key={item} type="button" onClick={() => setPeriod(item)} className={`rounded-md px-2 py-1.5 text-[10px] transition sm:px-2.5 ${period === item ? "bg-[#d8ad4d]/15 text-[#e8bf5b]" : "text-zinc-500 hover:text-zinc-200"}`}>{item}</button>)}</div></div>
            <div className="flex flex-col gap-5 px-5 pb-5 pt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:px-6 sm:pb-6"><div><p className="text-[10px] uppercase tracking-wider text-zinc-500">{selectedPerformance.label} sales</p><p className="mt-1 text-2xl font-semibold">{selectedPerformance.total}<span className="ml-2 text-xs font-medium text-emerald-400">{selectedPerformance.change}</span></p><p className="mt-3 text-[10px] text-zinc-500">Top product <span className="ml-1 font-medium text-zinc-300">{selectedPerformance.best}</span></p></div><div className="flex h-24 w-full min-w-0 items-end gap-1.5 sm:h-24 sm:max-w-[55%] sm:justify-end sm:gap-2">{selectedPerformance.bars.map((height, index) => <div key={`${period}-${index}`} className={`max-w-4 flex-1 rounded-t-sm ${index === selectedPerformance.bars.length - 1 ? "bg-[#e0b44e]" : "bg-[#8c6b28]/70"}`} style={{ height: `${height}%` }} />)}</div></div>
          </Panel>
        </section>

        <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 pb-2 text-[10px] text-zinc-600"><span className="flex items-center gap-1.5"><ShieldCheck size={12} />StockGuard Admin Console</span><span>Created by : Khairil Anwar</span></footer>
      </div>
    </main>
  );
};

export default Dashboard;
