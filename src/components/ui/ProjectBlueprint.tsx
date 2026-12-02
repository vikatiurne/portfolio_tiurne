"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { ProjectId } from "@/types";

export type BlueprintTile = { label: string; value: string };
export type Blueprint = { header: string; badge: string; tiles: BlueprintTile[] };

export function ProjectBlueprint({
  projectId,
  large = false,
}: {
  projectId: ProjectId;
  large?: boolean;
}) {
  const t = useTranslations("Projects");
  const blueprint = t.raw(`blueprints.${projectId}`) as Blueprint;

  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)]",
        large ? "p-5 sm:p-6" : "p-4",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "truncate font-mono text-[var(--muted)]",
            large ? "text-xs" : "text-[11px]",
          )}
        >
          {blueprint.header}
        </span>
        <span
          className={cn(
            "shrink-0 rounded-full bg-[var(--badge-bg)] font-mono text-[var(--badge-text)]",
            large ? "px-3 py-1 text-[11px]" : "px-2.5 py-1 text-[10px]",
          )}
        >
          {blueprint.badge}
        </span>
      </div>
      <div className={cn("mt-3 grid grid-cols-3", large ? "gap-3" : "gap-2")}>
        {blueprint.tiles.map((tile) => (
          <div
            key={tile.label}
            className={cn(
              "rounded-lg border border-[var(--surface-border)] bg-[var(--surface)]",
              large ? "p-3" : "p-2.5",
            )}
          >
            <p className={cn("font-mono text-[var(--muted)]", large ? "text-[11px]" : "text-[10px]")}>
              {tile.label}
            </p>
            <p
              className={cn(
                "mt-1 font-semibold leading-snug text-[var(--foreground)]",
                large ? "text-sm" : "text-[11px]",
              )}
            >
              {tile.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
