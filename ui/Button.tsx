export default function Button({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
}) {
  const styles =
    variant === "primary"
      ? "bg-indigo-600 hover:bg-indigo-700 text-white"
      : "hover:bg-zinc-200 dark:hover:bg-zinc-800";

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl transition-all duration-150 ${styles}`}
    >
      {children}
    </button>
  );
}
