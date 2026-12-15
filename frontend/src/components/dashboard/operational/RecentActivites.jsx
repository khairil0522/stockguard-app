
import { useState } from "react";
import { ArrowRight, UserRound } from "lucide-react";

import { formatDateID } from "../../../utils/formatters";
import Panel from "../shared/Panel";
import PanelHeading from "../shared/PanelHeading";
import AuditLogModal from "./AuditLogModal";

export default function RecentActivities({ activities = [] }) {
    const [isAuditLogOpen, setIsAuditLogOpen] = useState(false);

    return (
        <>
            <Panel className="overflow-hidden">
                <PanelHeading
                    title="Recent Activities"
                    subtitle="Latest actions across your workspace"
                    action={
                        <button
                            type="button"
                            onClick={() => setIsAuditLogOpen(true)}
                            className="flex items-center gap-1 text-xs font-medium text-[#e0b44e] hover:text-[#f6d27d]"
                        >
                            View All
                            <ArrowRight size={14} />
                        </button>
                    }
                />

                <div className="overflow-x-auto px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
                    {activities.length > 0 ? (
                        <table className="w-full min-w-[650px] text-left text-xs">
                            <thead>
                                <tr className="bg-white/[0.045] text-zinc-400">
                                    <th className="rounded-l-lg px-3 py-2.5 font-medium">Time</th>
                                    <th className="px-3 py-2.5 font-medium">Actor</th>
                                    <th className="px-3 py-2.5 font-medium">Action</th>
                                    <th className="px-3 py-2.5 font-medium">Entity</th>
                                    <th className="rounded-r-lg px-3 py-2.5 font-medium">Description</th>
                                </tr>
                            </thead>

                            <tbody>
                                {activities.map((activity) => (
                                    <tr
                                        key={`${activity.time}-${activity.action}`}
                                        className="border-b border-white/[0.055] last:border-0"
                                    >
                                        <td className="whitespace-nowrap px-3 py-3 text-zinc-400">
                                            {formatDateID(activity.time)}
                                        </td>

                                        <td className="whitespace-nowrap px-3 py-3">
                                            <span className="flex items-center gap-2 text-zinc-300">
                                                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#d8ad4d]/15 text-[#e2b64e]">
                                                    <UserRound size={12} />
                                                </span>
                                                {activity.actor}
                                            </span>
                                        </td>

                                        <td className="px-3 py-3">
                                            <span
                                                className={`rounded-md px-2 py-1 text-[10px] font-semibold ${activity.action === "CREATE_PRODUCT"
                                                        ? "bg-blue-500/15 text-blue-300"
                                                        : activity.action === "LOGIN_SUCCESS"
                                                            ? "bg-emerald-500/15 text-emerald-300"
                                                            : "bg-violet-500/15 text-violet-300"
                                                    }`}
                                            >
                                                {activity.action}
                                            </span>
                                        </td>

                                        <td className="px-3 py-3 text-zinc-300">
                                            {activity.entity}
                                        </td>

                                        <td className="whitespace-nowrap px-3 py-3 text-zinc-400">
                                            {activity.description}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="flex h-[270px] items-center justify-center">
                            <p className="text-sm text-zinc-400">No recent activities</p>
                        </div>
                    )}

                </div>
            </Panel>

            <AuditLogModal
                isOpen={isAuditLogOpen}
                onClose={() => setIsAuditLogOpen(false)}
            />
        </>
    );
}
