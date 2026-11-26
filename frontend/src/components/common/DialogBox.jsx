import { CircleCheck, CircleX, TriangleAlert, Info } from "lucide-react";

export default function DialogBox({ isOpen, title, message, type, onConfirm, onCancel, confirmText, cancelText}) {
  if (!isOpen) return null;

  const icons = {
    success: (
      <CircleCheck className="h-6 w-6 text-emerald-400" />
    ),
    error: (
      <CircleX className="h-6 w-6 text-red-400" />
    ),
    warning: (
      <TriangleAlert className="h-6 w-6 text-amber-400" />
    ),
    info: (
      <Info className="h-6 w-6 text-blue-400" />
    ),
    confirm: (
      <TriangleAlert className="h-6 w-6 text-[#d9a928]" />
    ),
  };

  const buttonStyles = {
    success:
      "bg-emerald-500 hover:bg-emerald-400",
    error:
      "bg-red-500 hover:bg-red-400",
    warning:
      "bg-amber-500 hover:bg-amber-400",
    info:
      "bg-blue-500 hover:bg-blue-400",
    confirm:
      "bg-[#d9a928] hover:brightness-110",
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#292929] bg-[#0d0d0e] p-6 shadow-2xl">

        {/* Dialog Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5">
            {icons[type]}
          </div>

          <h2 className="text-lg font-semibold text-white">
            {title}
          </h2>
        </div>

        {/* Dialog Message */}
        <p className="mt-4 text-sm leading-6 text-slate-400">
          {message}
        </p>

        {/* Dialog Actions */}
        <div className="mt-6 flex justify-end gap-3">

          {/* Cancel */}
          {type === "confirm" && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="
                rounded-lg
                border border-[#292929]
                bg-[#111113]
                px-4 py-2.5
                text-sm font-medium
                text-slate-300
                transition
                hover:bg-white/5
                hover:text-white
              "
            >
              {cancelText || "Cancel"}
            </button>
          )}

          {/* Confirm */}
          <button
            type="button"
            onClick={onConfirm}
            className={`
              rounded-lg
              px-4 py-2.5
              text-sm font-semibold
              text-black
              transition
              ${buttonStyles[type] || buttonStyles.info}
            `}
          >
            {confirmText || "OK"}
          </button>

        </div>
      </div>
    </div>
  );
}