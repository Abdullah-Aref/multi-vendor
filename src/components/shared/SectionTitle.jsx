export default function SectionTitle({ title, action = "View All" }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
      <button className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-soft">
        {action}
      </button>
    </div>
  );
}
