import { ArrowLeftRight, CalendarDays, Package, UserRoundPlus } from "lucide-react";

import Panel from "../shared/Panel";
import PanelHeading from "../shared/PanelHeading";

const quickActions = [
    { label: "Add Product", icon: Package },
    { label: "Adjust Stock", icon: ArrowLeftRight },
    { label: "Create Booking", icon: CalendarDays },
    { label: "Add User", icon: UserRoundPlus },
];

export default function QuickActions() {
    return (
        <Panel>
            <PanelHeading
                title="Quick Actions"
                subtitle="Common tasks, ready when you are"
            />

            <div className="grid grid-cols-2 gap-2.5 p-4 pt-4 lg:grid-cols-4 lg:gap-3 lg:px-5 lg:pb-5">
                {quickActions.map(({ label, icon: Icon }) => (
                    <button
                        key={label}
                        type="button"
                        className="group flex min-h-[104px] flex-col items-center justify-center gap-3 rounded-xl border border-white/[0.08] bg-[#151617] px-2 py-4 text-center transition hover:border-[#b28a32]/50 hover:bg-[#1b1914]"
                    >
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#d8ad4d]/10 text-[#e2b64e] transition group-hover:bg-[#d8ad4d]/20">
                            <Icon size={21} strokeWidth={1.8} />
                        </span>

                        <span className="text-xs font-medium text-zinc-300 group-hover:text-white">
                            {label}
                        </span>
                    </button>
                ))}
            </div>
        </Panel>
    );
}
