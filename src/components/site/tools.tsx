import { MCP_STATS, MCP_TOOL_GROUPS, type McpTool } from "@/lib/mcp-tools";
import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

const SHOWN = 6;

function Chip({ tool }: { tool: McpTool }) {
  return (
    <li
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md bg-raised px-2 font-mono text-[11.5px] text-muted-foreground",
        tool.flag && "border border-dashed border-line bg-transparent",
      )}
    >
      {tool.card ? (
        <span
          aria-label="returns an in-chat card"
          title="Returns an in-chat card"
          className="size-1.5 flex-none rounded-full bg-brand"
        />
      ) : null}
      {tool.name}
    </li>
  );
}

function Chips({ tools }: { tools: McpTool[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tools.map((t) => (
        <Chip key={t.name} tool={t} />
      ))}
    </ul>
  );
}

export function Tools() {
  const { total, on, gated, readOnly, write, destructive, cards, resources } =
    MCP_STATS;

  return (
    <section
      id="tools"
      className="relative border-t border-line bg-panel py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <Reveal inView>
          <span className="text-[11px] font-medium tracking-[0.12em] text-faint uppercase">
            The tools
          </span>
          <h2 className="mt-3 max-w-[18ch] text-[34px] leading-[1.05] font-bold text-balance md:text-[52px]">
            {on} tools, grouped the way you use them.
          </h2>
          <p className="mt-4 max-w-[58ch] text-lg text-muted-foreground">
            Every tool is a plain MCP tool, so any client can call it.{" "}
            {readOnly} only read and {write} change something. The {destructive}{" "}
            that delete or overwrite are marked destructive: the household can
            switch agent deletes off, and many are undoable for 24 hours.
          </p>
          <dl className="mt-6 flex flex-wrap gap-x-9 gap-y-3 text-[13px] text-faint">
            {[
              [on, "tools on by default"],
              [cards, "in-chat cards"],
              [resources, "resources"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <b className="mr-1.5 font-heading text-[28px] font-bold text-foreground">
                    {n}
                  </b>
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
          {MCP_TOOL_GROUPS.map((g, i) => {
            const live = g.tools.filter((t) => !t.flag);
            const off = g.tools.filter((t) => t.flag);
            const rest = live.slice(SHOWN);
            
            return (
              <Reveal key={g.id} inView delay={(i % 3) * 0.06}>
                <div className="h-full rounded-[20px] border border-line bg-background p-[22px] shadow-sm">
                  <div className="mb-3.5 flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold">{g.title}</h3>
                    <span className="font-heading text-[22px] font-bold text-brand-text">
                      {live.length}
                    </span>
                  </div>
                  <Chips tools={live.slice(0, SHOWN)} />
                  {rest.length > 0 ? (
                    <details className="group mt-2.5">
                      <summary className="cursor-pointer list-none text-[13px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">
                          + {rest.length} more
                        </span>
                        <span className="hidden group-open:inline">Show less</span>
                      </summary>
                      <div className="mt-2.5 grid gap-3">
                        {rest.length > 0 ? <Chips tools={rest} /> : null}
                        {off.length > 0 ? (
                          <div>
                            <p className="mb-1.5 text-xs text-faint">
                              Off by default. Turn on the{" "}
                              <code className="font-mono">mcp-share-links</code>{" "}
                              flag to share a recipe by link.
                            </p>
                            <Chips tools={off} />
                          </div>
                        ) : null}
                      </div>
                    </details>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal inView delay={0.1}>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-faint">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden />
              Returns an in-chat card
            </span>
            <span>
              {gated} share-link tools are off until you flip a flag, which
              makes {total} in all.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
