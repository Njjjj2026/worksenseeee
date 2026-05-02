"use client";

type Props = {
  label: string;
  value?: any;
  editing?: boolean;
  onChange?: (v: any) => void;
  type?: string;
};

export default function Field({
  label,
  value,
  editing = false,
  onChange,
  type = "text",
}: Props) {

  const display =
    type === "number"
      ? `₹${Number(value || 0).toLocaleString()}`
      : value || "—";

  return (
    <div className="space-y-1">
      <div className="text-zinc-400 text-sm">{label}</div>

      {!editing ? (
        <div className="text-lg text-zinc-200">{display}</div>
      ) : (
        <input
          type={type}
          className="w-full bg-white/10 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-indigo-500"
          value={value || ""}
          onChange={(e) =>
            onChange?.(
              type === "number"
                ? Number(e.target.value)
                : e.target.value
            )
          }
        />
      )}
    </div>
  );
}