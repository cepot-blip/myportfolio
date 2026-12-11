const rows: [string, string][] = [
  ["Base salary", "6.500.000"],
  ["Transport allowance", "600.000"],
  ["Overtime, 6 h", "337.500"],
  ["BPJS", "-260.000"],
  ["Income tax, PPh 21", "-97.500"],
];

/** A payslip as the HRIS renders it, drawn in code with plausible data. */
export function Payslip() {
  return (
    <div className="w-full max-w-sm rounded-t-xl border border-b-0 border-black/10 bg-[#fbfaf7] px-5 pt-5 pb-8 text-[#1c1b19] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out group-hover:-translate-y-1">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium">Payslip</p>
          <p className="font-mono text-xs text-[#6b6862]">November 2026 · PAY-2611-0142</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#e8f3ec] px-2 py-1 text-xs font-medium text-[#1f6b3f]">
          <span className="size-1.5 rounded-full bg-[#2f9a5b]" />
          Paid 25 Nov
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3 border-y border-dashed border-black/10 py-3">
        <div className="grid size-8 place-items-center rounded-full bg-[#ebe8e1] text-xs font-medium text-[#4a4741]">RK</div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">Rina Kartika</p>
          <p className="truncate text-xs text-[#6b6862]">Finance Staff · Head Office</p>
        </div>
      </div>

      <dl className="mt-3 space-y-2 font-mono text-[13px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="font-sans text-[#4a4741]">{k}</dt>
            <dd className={`tabular-nums ${v.startsWith("-") ? "text-[#9a3b2f]" : ""}`}>{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex items-baseline justify-between border-t border-black/10 pt-3">
        <span className="text-sm font-medium">Take-home pay</span>
        <span className="font-mono text-lg font-medium tabular-nums">Rp 7.080.000</span>
      </div>
    </div>
  );
}
