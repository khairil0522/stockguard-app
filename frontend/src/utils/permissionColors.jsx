export function getPermissionColor(permissionCode) {
    const module = permissionCode.split(".")[0];

    const colors = {
        product: "border-blue-500/30 bg-blue-500/10 text-blue-300",
        inventory: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        stock: "border-amber-500/30 bg-amber-500/10 text-amber-300",
        booking: "border-violet-500/30 bg-violet-500/10 text-violet-300",
        user: "border-pink-500/30 bg-pink-500/10 text-pink-300",
        role: "border-slate-500/30 bg-slate-500/10 text-slate-300",
        permission: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
        dashboard: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
        auditlog: "border-teal-500/30 bg-teal-500/10 text-teal-300",
    };

    return colors[module] ?? "border-slate-500/30 bg-slate-500/10 text-slate-300";
};