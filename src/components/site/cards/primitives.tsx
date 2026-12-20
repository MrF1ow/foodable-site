import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function fmt(n: number, decimals: number): string {
  if (n == null || Number.isNaN(n)) return "0";
  const r = decimals ? Number(n.toFixed(decimals)) : Math.round(n);
  const [whole, frac] = String(r).split(".");
  const withCommas = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return frac != null ? `${withCommas}.${frac}` : withCommas;
}

const FRACTIONS: Record<number, string> = { 0.25: "¼", 0.5: "½", 0.75: "¾" };

export function qty(amount: number, unit: string): string {
  const whole = Math.floor(amount);
  const frac = FRACTIONS[Math.round((amount - whole) * 100) / 100];
  const n = frac
    ? whole > 0
      ? `${whole}${frac}`
      : frac
    : String(Math.round(amount * 100) / 100);
  const u = unit && unit !== "each" ? unit : "";
  return [n, u].filter(Boolean).join(" ");
}

export function litres(ml: number): string {
  const tenth = Math.round(ml / 100) / 10;
  return tenth === 0 && ml > 0 ? "<0.1" : String(tenth);
}

export function CardShell({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-label={label}
      className={cn(
        "@container flex min-w-0 flex-col gap-3.5 rounded-[20px] border border-line bg-panel p-4",
        "[font-variant-numeric:tabular-nums] antialiased",
        "[--sugar:#65a30d] [--fiber:#0d9488] [--caffeine:#8b5e34] [--alcohol:var(--text-3)] [--calories:var(--kcal)]",
        "dark:[--sugar:#a3e635] dark:[--fiber:#14b8a6] dark:[--caffeine:#c69a6d]",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function CardHeader({
  title,
  meta,
  end,
}: {
  title: string;
  meta?: string;
  end?: ReactNode;
}) {
  return (
    <div className="flex min-h-[18px] min-w-0 items-center gap-2">
      <p className="m-0 text-[15px] leading-[18px] font-semibold whitespace-nowrap">
        {title}
      </p>
      {end ??
        (meta != null && meta !== "" ? (
          <span className="ml-auto min-w-0 truncate text-xs leading-[15px] text-muted-foreground">
            {meta}
          </span>
        ) : null)}
    </div>
  );
}

export function GroupLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center text-[11px] leading-[13px] font-semibold tracking-[0.9px] text-faint uppercase">
      {text}
    </div>
  );
}

export function Dot({
  color,
  tone,
  large,
  className,
}: {
  color?: string;
  tone?: "over" | "warn" | "dim";
  large?: boolean;
  className?: string;
}) {
  const toneClass =
    tone === "over"
      ? "bg-over"
      : tone === "warn"
        ? "bg-warn"
        : tone === "dim"
          ? "bg-faint"
          : undefined;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex-none rounded-full",
        large ? "size-[7px]" : "size-1.5",
        toneClass,
        className,
      )}
      style={toneClass ? undefined : { background: color }}
    />
  );
}

export function Bar({
  fraction,
  color,
  size = "md",
  goalAt,
}: {
  fraction: number;
  color: string;
  size?: "sm" | "md";
  goalAt?: number;
}) {
  const f = Math.min(1, Math.max(0, fraction));
  return (
    <div
      className={cn(
        "relative rounded-full bg-track",
        size === "sm" ? "h-[3px]" : "h-1",
      )}
    >
      {f > 0 ? (
        <i
          className="block h-full max-w-full rounded-full"
          style={{ width: `${(f * 100).toFixed(1)}%`, background: color }}
        />
      ) : null}
      {goalAt != null ? (
        <b
          className="absolute top-[-3px] h-2.5 w-[1.5px] bg-muted-foreground"
          style={{
            left: `${(Math.min(1, Math.max(0, goalAt)) * 100).toFixed(1)}%`,
            marginLeft: -0.75,
          }}
        />
      ) : null}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[15px] flex-none items-center rounded-full border border-line px-1.5 text-[11px] leading-[13px] text-muted-foreground">
      {children}
    </span>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 text-[11px] leading-[13px] text-faint">{children}</p>
  );
}

export function CheckMark({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-5 flex-none place-items-center rounded-full",
        on ? "bg-brand" : "border-[1.5px] border-faint",
      )}
    >
      {on ? (
        <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true">
          <path
            d="M1.5 5.2 5.2 8.6 12.5 1.4"
            fill="none"
            stroke="var(--on-brand)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </span>
  );
}

export function Pcf({
  protein,
  carbs,
  fat,
}: {
  protein: number;
  carbs: number;
  fat: number;
}) {
  return (
    <span className="flex gap-1.5 text-xs leading-[15px]">
      <span className="text-protein">P {protein}</span>
      <span className="text-carbs">C {carbs}</span>
      <span className="text-fat">F {fat}</span>
    </span>
  );
}
