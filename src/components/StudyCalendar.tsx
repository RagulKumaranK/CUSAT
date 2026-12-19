import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { getLocalDateString } from '../data/dailyQuotes';

interface StudyCalendarProps {
  activeDates: string[];
  currentStreak: number;
  longestStreak: number;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const StudyCalendar: React.FC<StudyCalendarProps> = ({
  activeDates,
  currentStreak,
  longestStreak,
}) => {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth()); // 0-11

  const activeSet = new Set(activeDates);
  const todayStr = getLocalDateString(now);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`;
  const activeThisMonth = activeDates.filter((d) => d.startsWith(monthPrefix)).length;

  const cells: (number | null)[] = [
    ...Array<null>(firstDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-slate-900">Study Streak Calendar</h2>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1.5 rounded-xl">
          <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>
            {currentStreak}d streak • Best {longestStreak}d
          </span>
        </div>
      </div>

      {/* Month Switcher */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="text-center">
          <p className="font-bold text-slate-900">{monthLabel}</p>
          <p className="text-xs text-slate-500">
            {activeThisMonth} {activeThisMonth === 1 ? 'day' : 'days'} studied this month
          </p>
        </div>

        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-slate-500 mb-1.5">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="h-10" />;
          }
          const dateStr = `${monthPrefix}${String(day).padStart(2, '0')}`;
          const isActive = activeSet.has(dateStr);
          const isToday = dateStr === todayStr;

          return (
            <div
              key={dateStr}
              title={isActive ? `${dateStr} — Studied` : dateStr}
              className={`h-10 rounded-xl flex items-center justify-center text-sm font-semibold border transition-colors ${
                isActive
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              } ${isToday ? 'ring-2 ring-blue-500 ring-offset-1' : ''}`}
            >
              {day}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-emerald-600 inline-block" />
          Studied
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded border-2 border-blue-500 inline-block" />
          Today
        </span>
      </div>
    </section>
  );
};
