export default function PanelHeading({ title, subtitle, action }) {
    return (
        <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-6 sm:pt-6">
            <div>
                <h2 className="text-sm font-semibold tracking-tight text-white sm:text-base">
                    {title}
                </h2>

                {subtitle && (
                    <p className="mt-1 text-xs text-zinc-500">
                        {subtitle}
                    </p>
                )}
            </div>

            {action}
        </div>
    );
}
