import { Bell, MoreHorizontal, Search } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/*
 * Small UI kit for the coded Foodable app views. Everything here is laid out
 * with container queries: a view is two columns once its container is at least
 * 672px wide (`@2xl/app`) and a single phone-style column below that, so the
 * same markup serves the hero window and the phone screens.
 */

export const APP = "@container/app";

export function Label({
  children,
  right,
  className,
}: {
  children: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between text-[10.5px] font-medium tracking-[0.1em] text-muted-foreground uppercase",
        className,
      )}
    >
      <span>{children}</span>
      {right !== undefined ? (
        <span className="text-[11.5px] tracking-normal normal-case">{right}</span>
      ) : null}
    </div>
  );
}

/** The desktop top bar: search, notifications and the Log food button. */
export function TopBar() {
  return (
    <div className="mb-6 hidden items-center justify-between gap-4 @2xl/app:flex">
      <div className="flex h-10 w-[310px] max-w-full items-center gap-2.5 rounded-xl border border-line bg-raised/70 px-3 text-sm text-faint">
        <Search className="size-[17px] flex-none" aria-hidden />
        <span className="flex-1 truncate">Search foods, recipes, barcodes</span>
        <span className="text-[11px]">⌘K</span>
      </div>
      <div className="flex items-center gap-4">
        <Bell className="size-[18px]" aria-hidden />
        <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-[13px] font-semibold text-on-brand">
          <span aria-hidden className="text-base leading-none">+</span>
          Log food
        </span>
      </div>
    </div>
  );
}

/** Page title block. On a phone it carries the bell and the avatar. */
export function PageHeader({
  title,
  sub,
  action,
  className,
}: {
  title: string;
  sub?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-3", className)}>
      <div className="min-w-0">
        <h2 className="text-[26px] leading-tight font-bold @2xl/app:text-[28px]">
          {title}
        </h2>
        {sub ? (
          <p className="mt-0.5 text-[13px] text-muted-foreground">{sub}</p>
        ) : null}
      </div>
      <div className="flex flex-none items-center gap-3">
        <span className="flex items-center gap-3 @2xl/app:hidden">
          <Bell className="size-[18px]" aria-hidden />
          <span className="grid size-[34px] place-items-center rounded-full border border-line text-xs text-muted-foreground">
            M
          </span>
        </span>
        {action}
      </div>
    </div>
  );
}

export function RoundButton({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-9 flex-none place-items-center rounded-full bg-raised text-lg leading-none">
      {children}
    </span>
  );
}

export function More() {
  return <MoreHorizontal className="size-4 flex-none text-faint" aria-hidden />;
}

/** `P 20  C 33  F 25` in the nutrition colours. */
export function Macros({ p, c, f }: { p: number; c: number; f: number }) {
  return (
    <span className="mt-0.5 flex gap-2 text-[11px]">
      <span className="text-protein">P {p}</span>
      <span className="text-carbs">C {c}</span>
      <span className="text-fat">F {f}</span>
    </span>
  );
}

type Part = { value: number; color: string };

const R = 92;
const CX = 100;
const CY = 100;

function point(f: number) {
  const a = Math.PI * f;
  return [CX - R * Math.cos(a), CY - R * Math.sin(a)] as const;
}

function arc(from: number, to: number) {
  const [x1, y1] = point(from);
  const [x2, y2] = point(to);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/** The calorie gauge: a track arc and one coloured arc per macro. */
export function Gauge({
  parts,
  goal,
  stroke = 13,
  className,
  children,
}: {
  parts: Part[];
  goal: number;
  stroke?: number;
  className?: string;
  children?: ReactNode;
}) {
  const gap = 0.012;
  const arcs = parts.map((p, n) => {
    const from = parts.slice(0, n).reduce((sum, q) => sum + Math.min(q.value / goal, 1), 0);
    const to = from + Math.min(p.value / goal, 1);
    return { d: arc(from + gap / 2, Math.max(from + gap / 2 + 0.002, to - gap / 2)), color: p.color };
  });
  return (
    <div className={cn("relative mx-auto aspect-[2/1.1] w-full", className)}>
      <svg viewBox="0 0 200 110" fill="none" aria-hidden className="absolute inset-0 size-full">
        <path d={arc(0, 1)} stroke="var(--track)" strokeWidth={stroke} strokeLinecap="round" />
        {arcs.map((a) => (
          <path key={a.color + a.d} d={a.d} stroke={a.color} strokeWidth={stroke} strokeLinecap="round" />
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">{children}</div>
    </div>
  );
}

/** `● Protein / 56 / 140 g / bar`. */
export function MacroBar({
  name,
  value,
  goal,
  unit = "g",
  color,
  bg,
}: {
  name: string;
  value: number;
  goal: number;
  unit?: string;
  color: string;
  bg: string;
}) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
        <span className="size-1.5 rounded-full" style={{ background: color }} />
        {name}
      </div>
      <div className="mt-0.5 text-[15px] font-semibold">
        {value}
        <span className="ml-1 text-[11.5px] font-normal text-faint">
          / {goal} {unit}
        </span>
      </div>
      <div className={cn("mt-1.5 h-[3px] overflow-hidden rounded-full", bg)}>
        <div
          className="h-full rounded-full"
          style={{ width: `${Math.min(100, (value / goal) * 100)}%`, background: color }}
        />
      </div>
    </div>
  );
}

/** A hairline-separated list row container. */
export function Rows({ children, className }: { children: ReactNode; className?: string }) {
  return <ul className={cn("divide-y divide-line border-b border-line", className)}>{children}</ul>;
}
