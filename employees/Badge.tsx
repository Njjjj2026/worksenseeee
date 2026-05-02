export default function Badge({
  children,
  color
}: {
  children: React.ReactNode;
  color: "blue" | "purple";
}) {
  const map = {
    blue: "bg-blue-500/20 text-blue-300",
    purple: "bg-purple-500/20 text-purple-300"
  };

  return (
    <div className={`px-3 py-1 rounded-lg w-fit text-sm ${map[color]}`}>
      {children}
    </div>
  );
}
