import { Pencil, Trash2 } from "lucide-react";

export function Field({ label, value, onChange, type = "text", textarea, placeholder, required }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] font-space uppercase tracking-wider text-zinc-400 font-bold">
        {label}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          rows={3}
          placeholder={placeholder}
          className="bg-black/40 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500/60 transition-colors placeholder:text-zinc-600 resize-y"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          className="bg-black/40 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500/60 transition-colors placeholder:text-zinc-600"
        />
      )}
    </label>
  );
}

export function FormCard({ title, onSubmit, children, editing, onCancel, extra }) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-zinc-950/60 border border-zinc-800/70 rounded-2xl p-6 shadow-lg backdrop-blur-md flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold font-space uppercase tracking-wider text-white">
          {editing ? `Edit ${title}` : `Add ${title}`}
        </h3>
        {extra}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
      <div className="flex gap-3 pt-1">
        <button
          type="submit"
          className="bg-sky-500 hover:bg-sky-400 text-white font-space font-bold uppercase tracking-wider text-xs py-2.5 px-5 rounded-lg transition-colors"
        >
          {editing ? "Save Changes" : `Add ${title}`}
        </button>
        {editing && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-space font-bold uppercase tracking-wider text-xs py-2.5 px-5 rounded-lg transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export function ListSection({ title, count, children }) {
  return (
    <div className="mt-8">
      <h4 className="text-xs font-space uppercase tracking-wider text-zinc-500 font-bold mb-3 flex items-center gap-2">
        {title}
        <span className="text-sky-400">({count})</span>
      </h4>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

export function ListRow({ image, title, subtitle, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-3 bg-black/30 border border-zinc-900 rounded-xl p-3 hover:border-zinc-800 transition-colors">
      {image ? (
        <img
          src={image || "/placeholder.svg"}
          alt=""
          className="w-10 h-10 rounded-lg object-cover border border-zinc-800 shrink-0"
        />
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="text-sm text-white font-medium truncate">{title}</p>
        {subtitle && <p className="text-xs text-zinc-500 font-light truncate">{subtitle}</p>}
      </div>
      <div className="flex gap-1.5 shrink-0">
        <button
          onClick={onEdit}
          title="Edit"
          className="p-2 rounded-lg bg-zinc-900 hover:bg-sky-500/20 text-zinc-400 hover:text-sky-300 transition-colors"
        >
          <Pencil size={14} />
        </button>
        <button
          onClick={onDelete}
          title="Delete"
          className="p-2 rounded-lg bg-zinc-900 hover:bg-red-500/20 text-zinc-400 hover:text-red-300 transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

export function empty(fields) {
  return fields.reduce((acc, f) => ({ ...acc, [f]: "" }), {});
}
