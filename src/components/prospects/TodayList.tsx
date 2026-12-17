"use client";

import Link from "next/link";
import { useState } from "react";

import { LogTouchModal } from "@/components/touches/LogTouchModal";
import { ChannelIcon } from "@/components/ui/ChannelIcon";
import { daysBetween, overdueLabel } from "@/lib/date";
import { lastTouch, lastTouchLine } from "@/lib/lastTouch";
import { CHANNEL_LABELS, type DueProspect } from "@/lib/types";

type Props = {
  prospects: DueProspect[];
  today: string;
  timezone: string;
  defaultInterval: number;
};

export function TodayList({
  prospects,
  today,
  timezone,
  defaultInterval,
}: Props) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = prospects.find((p) => p.id === openId) ?? null;

  return (
    <>
      <ul className="-mx-3">
        {prospects.map((p) => {
          const late = p.next_follow_up_date
            ? daysBetween(p.next_follow_up_date, today)
            : 0;

          // What happened last time, in the same words the digest used. Until
          // there is a history, the row falls back to how to reach them, which
          // is the only other thing worth knowing at a glance.
          const touch = lastTouch(p, timezone);
          const subtitle =
            touch === null
              ? `${CHANNEL_LABELS[p.channel]} · ${p.contact_info}`
              : `Last: ${lastTouchLine(touch, touch.note)}`;

          return (
            <li key={p.id} className="px-3">
              <div className="row-live group -mx-3 flex items-center gap-3 rounded-lg px-3 py-3">
                <button
                  type="button"
                  onClick={() => setOpenId(p.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span data-channel={p.channel} className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper-sunk text-ink-faint ring-1 ring-rule transition-[background-color,color,box-shadow] duration-150 group-hover:bg-accent-wash group-hover:text-accent-ink group-hover:ring-accent-line">
                    <ChannelIcon channel={p.channel} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-medium text-ink">
                      {p.name}
                    </span>
                    {/* One line, clipped rather than wrapped: a long note must
                        not push the next name down the screen. The full text is
                        on the title, and on the prospect's own page. */}
                    <span
                      title={touch?.note ?? undefined}
                      className="mt-0.5 block truncate text-[13px] text-ink-soft"
                    >
                      {subtitle}
                    </span>
                  </span>
                </button>

                <span
                  className={`tnum shrink-0 rounded-full px-2 py-0.5 text-[12px] whitespace-nowrap ${
                    late >= 7
                      ? "bg-late/12 font-medium text-late ring-1 ring-late/25"
                      : late > 0
                        ? "text-ink-soft"
                        : "text-ink-faint"
                  }`}
                >
                  {overdueLabel(late)}
                </span>

                {/* Revealed on hover, but never on touch -- where nothing hovers,
                    a hover-only affordance is simply a missing one. */}
                <Link
                  href={`/prospects/${p.id}`}
                  className="press shrink-0 rounded-md px-2 py-1 text-[13px] text-ink-faint hover:bg-surface hover:text-ink focus-visible:opacity-100 md:opacity-0 md:transition-opacity md:duration-150 md:group-hover:opacity-100"
                >
                  Open
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      {open && (
        <LogTouchModal
          open
          onClose={() => setOpenId(null)}
          prospect={{ id: open.id, name: open.name, channel: open.channel }}
          today={today}
          timezone={timezone}
          defaultInterval={defaultInterval}
        />
      )}
    </>
  );
}
