interface MetricCardProps {
  title: string;
  value: string;
  color?: "success" | "warning" | "error";
}

export default function MetricCard({ title, value, color = "success" }: MetricCardProps) {
  const colorClass =
    color === "success" ? "text-success" :
    color === "warning" ? "text-warning" : "text-error";

  return (
    <div className="bg-surface rounded-2xl p-6 shadow-glow border border-primary/20">
      <h3 className="text-gray-400 text-sm">{title}</h3>
      <p className={`text-3xl font-semibold mt-2 ${colorClass}`}>{value}</p>
    </div>
  );
}