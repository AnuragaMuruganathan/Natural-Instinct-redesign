/** Label/value rows (dates, prices, location) to drop inside SplitFeature children. */
export default function FactList({ rows, dark = false }: { rows: { label: string; value: string }[]; dark?: boolean }) {
  const line = dark ? "border-white/20" : "border-earth/15";
  return (
    <dl className={`mt-7 border-t ${line}`}>
      {rows.map((r) => (
        <div key={r.label} className={`flex flex-col gap-1 border-b py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${line}`}>
          <dt className={`text-eyebrow uppercase tracking-[0.18em] ${dark ? "text-white/75" : "text-earth/75"}`}>{r.label}</dt>
          <dd className="text-[1.1rem] sm:text-right">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
