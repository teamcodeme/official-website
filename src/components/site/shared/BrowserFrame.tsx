import type { ReactNode } from "react";

/** A browser-window frame around a screenshot. */
export function BrowserFrame({ url, children }: { url?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] shadow-elevated">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-green/80" />
        {url && (
          <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
            {url}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
