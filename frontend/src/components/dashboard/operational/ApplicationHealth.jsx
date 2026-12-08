import { Activity, Clock3, Database, HardDrive, Layers3 } from "lucide-react";

import Panel from "../shared/Panel";
import PanelHeading from "../shared/PanelHeading";

export default function ApplicationHealth({ health }) {
    const renderHealthIcon = (name) => {
        const ServiceIcon = {
            api: Activity,
            database: Database,
            redis: Layers3,
            storage: HardDrive,
            scheduler: Clock3,
        }[name] ?? Activity;

        return <ServiceIcon size={17} />;
    };

    const healthServices = Object.entries(health?.services ?? {});

    return (
        <Panel>
            <PanelHeading
                title="Application Health"
                subtitle="Live service indicators"
                action={
                    <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/[0.08] px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {health?.overall_status ?? "Checking..."}
                    </span>
                }
            />

            <div className="grid grid-cols-1 gap-2 p-4 pt-4 sm:grid-cols-2 sm:px-5 sm:pb-5 xl:grid-cols-3 2xl:grid-cols-5">
                {healthServices.map(([name, service]) => (
                    <div
                        key={name}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#151617] p-3"
                    >
                        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-300">
                            {renderHealthIcon(name)}
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-xs font-medium text-zinc-200">
                                {name}
                            </p>
                            <p className="mt-0.5 text-[10px] text-emerald-400">
                                {service.status}
                            </p>
                        </div>

                        <span className="text-[10px] text-zinc-500">
                            {service.metric}
                        </span>
                    </div>
                ))}
            </div>
        </Panel>
    );
}
