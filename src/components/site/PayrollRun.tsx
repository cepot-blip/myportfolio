import { Check } from "lucide-react";

type Step = { label: string; meta: string; state: "done" | "running" | "queued" };

const steps: Step[] = [
  { label: "Attendance locked", meta: "248 employees", state: "done" },
  { label: "Overtime and leave approved", meta: "31 requests", state: "done" },
  { label: "Salary, BPJS and PPh 21", meta: "248 payslips", state: "done" },
  { label: "Bank transfer file", meta: "184 of 248", state: "running" },
  { label: "Payslips sent to the app", meta: "queued", state: "queued" },
];

/** A payroll run as the HRIS shows it, drawn in code with fictional data. */
export function PayrollRun() {
  return (
    <div className="w-full rounded-2xl border border-border bg-card text-card-foreground">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
        <div>
          <p className="text-sm font-medium">Payroll run</p>
          <p className="font-mono text-xs text-muted-foreground">November 2026 · 3 divisions</p>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-live" />
          step 4 of 5
        </span>
      </div>

      <ol className="px-5 py-2">
        {steps.map((s) => (
          <li key={s.label} className="flex min-h-12 items-center gap-3 border-b border-border/60 py-2 last:border-0">
            <span
              className={
                s.state === "done"
                  ? "grid size-5 shrink-0 place-items-center rounded-full bg-foreground/10 text-foreground"
                  : s.state === "running"
                    ? "grid size-5 shrink-0 place-items-center rounded-full border border-live"
                    : "size-5 shrink-0 rounded-full border border-dashed border-muted-foreground/40"
              }
            >
              {s.state === "done" && <Check className="size-3" strokeWidth={2} />}
              {s.state === "running" && <span className="size-1.5 rounded-full bg-live" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className={`truncate text-sm ${s.state === "queued" ? "text-muted-foreground" : ""}`}>{s.label}</p>
              {s.state === "running" && (
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-foreground/10">
                  <div className="h-full w-[74%] rounded-full bg-live" />
                </div>
              )}
            </div>
            <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">{s.meta}</span>
          </li>
        ))}
      </ol>

      <div className="flex items-baseline justify-between gap-4 border-t border-border px-5 py-4">
        <span className="text-sm text-muted-foreground">Net pay to transfer</span>
        <span className="font-mono text-lg font-medium tabular-nums">Rp 1.842.560.000</span>
      </div>
    </div>
  );
}
