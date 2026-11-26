import { Eye, Pencil, Trash2, Check, X } from "lucide-react";

const iconMap = {
  view: Eye,
  edit: Pencil,
  delete: Trash2,
  confirm: Check,
  cancel: X,
};

export default function ActionButton({ type = "view", label, onClick }) {
  const Icon = iconMap[type];
  const danger = type === "delete";

  return (
    <button
      type="button"
      title={label}
      onClick={onClick}
      className={`
        flex items-center justify-center rounded-lg
        border border-[#292929]
        bg-[#111113]
        p-2
        transition
        ${danger
          ? "text-red-400 hover:border-red-500/40 hover:bg-red-500/10"
          : "text-slate-400 hover:border-[#5b4618] hover:text-[#d9a928]"
        }
      `}
    >
      <Icon size={16} />
    </button>
  );
}