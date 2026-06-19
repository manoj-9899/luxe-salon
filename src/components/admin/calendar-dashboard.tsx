"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { StatusSelect, phoneLink, whatsappLink } from "@/components/admin/lead-utils";
import {
  CALENDAR_LEGEND_STATUSES,
  STATUS_CHIP_STYLES,
  STATUS_LABELS,
} from "@/lib/admin/status";
import type { CalendarAppointment } from "@/lib/admin/calendar-utils";
import {
  MONTH_NAMES,
  WEEKDAY_LABELS,
  addDays,
  addMonths,
  formatDateKey,
  parseDateKey,
  startOfMonth,
  startOfWeek,
  endOfMonth,
} from "@/lib/admin/calendar-utils";
import { cn } from "@/lib/utils";

type CalendarView = "month" | "week" | "day";

export function CalendarDashboard({
  appointments,
  initialDate,
  initialView,
}: {
  appointments: CalendarAppointment[];
  initialDate: string;
  initialView: CalendarView;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<CalendarAppointment | null>(null);

  const view = (searchParams.get("view") as CalendarView) || initialView;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const effectiveView: CalendarView = isMobile && view === "month" ? "day" : view;
  const dateKey = searchParams.get("date") || initialDate;
  const focusDate = parseDateKey(dateKey);

  const byDate = useMemo(() => {
    const map = new Map<string, CalendarAppointment[]>();
    for (const appt of appointments) {
      const list = map.get(appt.date) ?? [];
      list.push(appt);
      map.set(appt.date, list);
    }
    for (const [, list] of map) {
      list.sort((a, b) => a.timeSortMinutes - b.timeSortMinutes);
    }
    return map;
  }, [appointments]);

  const navigate = (nextDate: Date, nextView?: CalendarView) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("date", formatDateKey(nextDate));
    if (nextView) params.set("view", nextView);
    router.push(`/admin/calendar?${params.toString()}`);
  };

  const setView = (v: CalendarView) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", v);
    params.set("date", dateKey);
    router.push(`/admin/calendar?${params.toString()}`);
  };

  const monthStart = startOfMonth(focusDate);
  const monthEnd = endOfMonth(focusDate);
  const gridStart = startOfWeek(monthStart);
  const gridDays: Date[] = [];
  let cursor = gridStart;
  while (cursor <= addDays(monthEnd, 6) || gridDays.length % 7 !== 0) {
    gridDays.push(new Date(cursor));
    cursor = addDays(cursor, 1);
    if (gridDays.length >= 42) break;
  }

  const weekStart = startOfWeek(focusDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const dayAppointments = byDate.get(dateKey) ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              navigate(
                effectiveView === "month"
                  ? addMonths(focusDate, -1)
                  : effectiveView === "week"
                    ? addDays(focusDate, -7)
                    : addDays(focusDate, -1)
              )
            }
            className="min-h-11 min-w-11 inline-flex items-center justify-center text-sm border border-warm-300/40 rounded-sm hover:bg-warm-100"
            aria-label="Previous"
          >
            ←
          </button>
          <h2 className="font-display text-xl text-warm-900 min-w-[200px] text-center">
            {effectiveView === "day"
              ? focusDate.toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : `${MONTH_NAMES[focusDate.getMonth()]} ${focusDate.getFullYear()}`}
          </h2>
          <button
            type="button"
            onClick={() =>
              navigate(
                effectiveView === "month"
                  ? addMonths(focusDate, 1)
                  : effectiveView === "week"
                    ? addDays(focusDate, 7)
                    : addDays(focusDate, 1)
              )
            }
            className="min-h-11 min-w-11 inline-flex items-center justify-center text-sm border border-warm-300/40 rounded-sm hover:bg-warm-100"
            aria-label="Next"
          >
            →
          </button>
          <button
            type="button"
            onClick={() => navigate(new Date())}
            className="text-xs uppercase tracking-wider text-gold-text hover:underline ml-2"
          >
            Today
          </button>
        </div>

        <div className="flex rounded-sm border border-warm-300/40 overflow-hidden">
          {(["month", "week", "day"] as CalendarView[]).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={cn(
                "px-4 py-2 min-h-11 text-xs uppercase tracking-wider",
                v === "month" && "hidden md:inline-flex",
                view === v ? "bg-gold text-black font-semibold" : "hover:bg-warm-100"
              )}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-[10px] uppercase tracking-wider">
        {CALENDAR_LEGEND_STATUSES.map((s) => (
          <span
            key={s}
            className={cn("px-2 py-1 rounded-sm border", STATUS_CHIP_STYLES[s])}
          >
            {STATUS_LABELS[s]}
          </span>
        ))}
        <span className="text-warm-muted self-center normal-case tracking-normal text-xs">
          Also: reviewed, contacted
        </span>
      </div>

      {effectiveView === "month" && (
        <div className="border border-warm-300/30 rounded-sm overflow-hidden bg-white">
          <div className="grid grid-cols-7 border-b border-warm-300/20 bg-warm-50">
            {WEEKDAY_LABELS.map((d) => (
              <div
                key={d}
                className="p-2 text-center text-[10px] uppercase tracking-wider text-warm-muted"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {gridDays.map((day) => {
              const key = formatDateKey(day);
              const inMonth = day.getMonth() === focusDate.getMonth();
              const dayAppts = byDate.get(key) ?? [];
              const isToday = key === formatDateKey(new Date());

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    navigate(day, "day");
                  }}
                  className={cn(
                    "min-h-[88px] p-1.5 border-t border-r border-warm-300/15 text-left hover:bg-warm-50/80 transition-colors",
                    !inMonth && "bg-warm-50/50 text-warm-muted",
                    isToday && "ring-1 ring-inset ring-gold/40"
                  )}
                >
                  <span className="text-xs font-medium">{day.getDate()}</span>
                  <div className="mt-1 space-y-0.5">
                    {dayAppts.slice(0, 3).map((a) => (
                      <div
                        key={a.id}
                        className={cn(
                          "text-[9px] px-1 py-0.5 rounded-sm border truncate",
                          STATUS_CHIP_STYLES[a.status]
                        )}
                      >
                        {a.time} {a.customerName.split(" ")[0]}
                      </div>
                    ))}
                    {dayAppts.length > 3 && (
                      <p className="text-[9px] text-warm-muted">+{dayAppts.length - 3} more</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {effectiveView === "week" && (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
          {weekDays.map((day) => {
            const key = formatDateKey(day);
            const dayAppts = byDate.get(key) ?? [];
            return (
              <div
                key={key}
                className="border border-warm-300/30 rounded-sm bg-white min-h-[200px]"
              >
                <div className="p-2 border-b border-warm-300/20 bg-warm-50 text-center">
                  <p className="text-[10px] uppercase text-warm-muted">
                    {WEEKDAY_LABELS[day.getDay() === 0 ? 6 : day.getDay() - 1]}
                  </p>
                  <p className="font-medium text-sm">{day.getDate()}</p>
                </div>
                <div className="p-2 space-y-1.5">
                  {dayAppts.length === 0 && (
                    <p className="text-xs text-warm-muted text-center py-4">No appointments</p>
                  )}
                  {dayAppts.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setSelected(a)}
                      className={cn(
                        "w-full text-left text-xs p-2 rounded-sm border",
                        STATUS_CHIP_STYLES[a.status]
                      )}
                    >
                      <p className="font-medium">{a.time}</p>
                      <p className="truncate">{a.customerName}</p>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {effectiveView === "day" && (
        <div className="border border-warm-300/30 rounded-sm bg-white divide-y divide-warm-300/15">
          {dayAppointments.length === 0 ? (
            <p className="p-8 text-center text-warm-muted text-sm">No appointments this day.</p>
          ) : (
            dayAppointments.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelected(a)}
                className="w-full text-left p-4 hover:bg-warm-50 flex flex-wrap gap-4 items-start"
              >
                <div className="w-20 shrink-0">
                  <p className="font-medium text-sm">{a.time}</p>
                  <span
                    className={cn(
                      "inline-block mt-1 text-[10px] uppercase px-1.5 py-0.5 rounded-sm border",
                      STATUS_CHIP_STYLES[a.status]
                    )}
                  >
                    {STATUS_LABELS[a.status]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-warm-900">{a.customerName}</p>
                  <p className="text-sm text-warm-muted">{a.serviceName}</p>
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appt-detail-title"
          onClick={() => setSelected(null)}
          onKeyDown={(e) => e.key === "Escape" && setSelected(null)}
        >
          <div
            className="bg-white rounded-sm border border-warm-300/30 w-full max-w-md p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 id="appt-detail-title" className="font-display text-xl text-warm-900">
                Appointment
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-11 px-3 text-warm-muted hover:text-warm-900 text-sm"
              >
                Close
              </button>
            </div>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-warm-muted">Customer</dt>
                <dd className="font-medium">{selected.customerName}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-warm-muted">Service</dt>
                <dd>{selected.serviceName}</dd>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-warm-muted">Date</dt>
                  <dd>{selected.date}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-warm-muted">Time</dt>
                  <dd>{selected.time}</dd>
                </div>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-warm-muted">Phone</dt>
                <dd className="flex gap-3">
                  <a href={phoneLink(selected.phone)} className="text-gold-text hover:underline">
                    Call
                  </a>
                  <a
                    href={whatsappLink(selected.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-text hover:underline"
                  >
                    WhatsApp
                  </a>
                </dd>
              </div>
              {selected.email && (
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-warm-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${selected.email}`} className="text-gold-text hover:underline">
                      {selected.email}
                    </a>
                  </dd>
                </div>
              )}
              {selected.notes && (
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-warm-muted">Notes</dt>
                  <dd className="text-warm-700 whitespace-pre-wrap">{selected.notes}</dd>
                </div>
              )}
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-warm-muted mb-2">Status</dt>
                <dd>
                  <StatusSelect type="appointments" id={selected.id} value={selected.status} />
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-[10px] text-warm-muted">
              Times use discrete booking slots — not continuous scheduling.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
