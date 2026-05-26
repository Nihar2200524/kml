import React, { useState, useEffect } from 'react';
import { Search, Loader2, ArrowRight, Bell, Calendar, Cpu, CheckCircle, AlertCircle, Play } from 'lucide-react';
import { RepairBooking, RepairStatus } from '../types';

interface TrackingSectionProps {
  bookings: RepairBooking[];
  activeTrackingId: string;
  setActiveTrackingId: (id: string | ((prev: string) => string)) => void;
  onSimulateProgress: (bookingId: string) => void;
  darkMode: boolean;
}

const statusSteps: Array<{ status: RepairStatus; label: string; desc: string }> = [
  { status: 'Submitted', label: 'Order Lodged', desc: 'Appointment requested & registered.' },
  { status: 'Received', label: 'TV Received', desc: 'Securely logged at our workshop yard.' },
  { status: 'Diagnosed', label: 'Fully Diagnosed', desc: 'Circuitry & firmware diagnostics completed.' },
  { status: 'In_Progress', label: 'Repair in Progress', desc: 'Precision soldering & parts integration.' },
  { status: 'Awaiting_Parts', label: 'Awaiting Parts', desc: 'Secure transit of premium OEM parts.' },
  { status: 'Testing', label: 'Quality Testing', desc: '24-hour video stability & heat stress check.' },
  { status: 'Ready_for_Pickup', label: 'Ready for Pickup', desc: 'Fully restored & clean. Invoice ready.' },
  { status: 'Completed', label: 'Completed', desc: 'Handed over with 30-day guarantee.' },
];

export default function TrackingSection({
  bookings,
  activeTrackingId,
  setActiveTrackingId,
  onSimulateProgress,
  darkMode,
}: TrackingSectionProps) {
  const [searchVal, setSearchVal] = useState(activeTrackingId || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [searching, setSearching] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<RepairBooking | null>(null);

  // Sync with activeTrackingId prop changes
  useEffect(() => {
    if (activeTrackingId) {
      setSearchVal(activeTrackingId);
      const found = bookings.find(
        (b) => b.id.toLowerCase() === activeTrackingId.toLowerCase()
      );
      if (found) {
        setSelectedBooking(found);
        setErrorMsg('');
      }
    }
  }, [activeTrackingId, bookings]);

  const handleSearchCommit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = searchVal.trim();
    if (!id) {
      setErrorMsg('Please specify a valid tracking number.');
      return;
    }

    setSearching(true);
    setErrorMsg('');

    setTimeout(() => {
      const match = bookings.find(
        (b) => b.id.toLowerCase() === id.toLowerCase()
      );
      setSearching(false);
      if (match) {
        setSelectedBooking(match);
        setActiveTrackingId(match.id);
      } else {
        setSelectedBooking(null);
        setErrorMsg(`No active repair found with ID "${id}". Try DEMO-QLED-202, DEMO-OLED-404, or book a new appointment.`);
      }
    }, 400);
  };

  const getStatusIndex = (currentStatus: RepairStatus) => {
    return statusSteps.findIndex((step) => step.status === currentStatus);
  };

  const currentIndex = selectedBooking ? getStatusIndex(selectedBooking.status) : -1;

  // Track state progress percentage
  const getProgressPercentage = (status: RepairStatus) => {
    const idx = getStatusIndex(status);
    if (idx < 0) return 0;
    return Math.round(((idx + 1) / statusSteps.length) * 100);
  };

  const getBadgeStyle = (status: RepairStatus) => {
    switch (status) {
      case 'Submitted':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Received':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Diagnosed':
        return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'In_Progress':
        return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
      case 'Awaiting_Parts':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'Testing':
        return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/25';
      case 'Ready_for_Pickup':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/25';
      case 'Completed':
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
      default:
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  return (
    <section id="tracking" className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
          darkMode ? 'bg-indigo-900/40 text-indigo-300' : 'bg-indigo-100 text-indigo-700'
        }`}>
          Live Diagnostics
        </span>
        <h2 className={`mt-4 text-3xl md:text-4xl font-sans font-bold tracking-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Track Your TV Status
        </h2>
        <p className={`mt-3 text-base ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Enter your unique Repair ID to view live progress logs, parts orders, technician notes, and quality controls.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Search bar */}
        <form onSubmit={handleSearchCommit} className="mb-8 select-none">
          <div className="relative">
            <input
              id="tracking-search-input"
              type="text"
              placeholder="Enter Repair Order ID (e.g., DEMO-QLED-202)"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className={`w-full py-4 pl-12 pr-32 rounded-2xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-white placeholder-slate-500 focus:bg-slate-950'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-slate-50/50'
              }`}
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <Search className="w-5 h-5 text-slate-400" />
            </div>
            <button
              id="btn-track-submit"
              type="submit"
              disabled={searching}
              className="absolute right-2 top-2 bottom-2 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center gap-2 transition-all cursor-pointer active:scale-[0.98] disabled:opacity-75"
            >
              {searching ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Tracking...
                </>
              ) : (
                <>
                  Track Status <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
          {errorMsg && (
            <p className="mt-3 text-xs text-rose-500 flex items-center gap-1.5 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errorMsg}
            </p>
          )}

          {/* Quick recommendations */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Quick Demo IDs:</span>
            {bookings
              .filter((b) => b.id.startsWith('DEMO'))
              .map((b) => (
                <button
                  id={`demo-quick-${b.id}`}
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setSearchVal(b.id);
                    setSelectedBooking(b);
                    setActiveTrackingId(b.id);
                    setErrorMsg('');
                  }}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                    selectedBooking?.id === b.id
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : darkMode
                      ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  {b.id} ({b.tvBrandModel.split(' ')[0]})
                </button>
              ))}
          </div>
        </form>

        {/* Selected Repair Summary Panel */}
        {selectedBooking ? (
          <div
            id="tracking-result-panel"
            className={`p-6 md:p-8 rounded-3xl border transition-all duration-300 ${
              darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-100 shadow-md'
            }`}
          >
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-dashed border-slate-800/10 dark:border-slate-100/10">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-600/10 rounded-2xl text-indigo-500">
                  <Cpu className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`text-xl font-bold font-mono tracking-wider ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {selectedBooking.id}
                    </h3>
                    <span
                      className={`text-xs px-2.5 py-0.5 font-semibold rounded-full border ${getBadgeStyle(
                        selectedBooking.status
                      )}`}
                    >
                      {selectedBooking.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Device: <strong className={darkMode ? 'text-slate-300' : 'text-slate-800'}>{selectedBooking.tvBrandModel}</strong> | Service:{' '}
                    <span className="font-semibold">{selectedBooking.serviceType}</span>
                  </p>
                </div>
              </div>

              {/* Simulation control for demonstrating notifications */}
              <div className="flex flex-col items-end gap-1.5">
                <button
                  id="btn-simulate-repair-step"
                  type="button"
                  onClick={() => onSimulateProgress(selectedBooking.id)}
                  title="Progression demonstrator"
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-1 transition-all ${
                    darkMode
                      ? 'bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-white'
                      : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-600'
                  }`}
                >
                  <Play className="w-3 h-3 fill-indigo-500" /> Simulate Next Repair Stage
                </button>
                <span className={`text-[10px] font-mono select-none ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Click to test automatic portal updates & notifications
                </span>
              </div>
            </div>

            {/* Quick specifications grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-dashed border-slate-800/10 dark:border-slate-100/10">
              <div>
                <span className={`text-[10px] uppercase font-mono tracking-wider block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Client Name
                </span>
                <span className={`text-sm font-semibold block ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                  {selectedBooking.customerName}
                </span>
              </div>
              <div>
                <span className={`text-[10px] uppercase font-mono tracking-wider block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Registration Date
                </span>
                <span className={`text-sm font-semibold block ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                  {new Date(selectedBooking.bookedAt).toLocaleDateString()}
                </span>
              </div>
              <div>
                <span className={`text-[10px] uppercase font-mono tracking-wider block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Scheduled Return
                </span>
                <span className={`text-sm font-semibold block text-indigo-400`}>
                  {selectedBooking.scheduledDate ? new Date(selectedBooking.scheduledDate).toLocaleDateString() : 'TBD (After Diagnosis)'}
                </span>
              </div>
              <div>
                <span className={`text-[10px] uppercase font-mono tracking-wider block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Completion Index
                </span>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-full bg-slate-700/30 rounded-full h-1.5">
                    <div
                      className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${getProgressPercentage(selectedBooking.status)}%` }}
                    />
                  </div>
                  <span className={`text-xs font-bold font-mono ${darkMode ? 'text-slate-300' : 'text-slate-850'}`}>
                    {getProgressPercentage(selectedBooking.status)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Left/Right layout: Timeline & Notification log */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6">
              {/* Vertical stepper for repair stages */}
              <div className="lg:col-span-2 space-y-4">
                <h4 className={`text-xs font-bold font-mono uppercase tracking-wider mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Repair Process Lifecycle
                </h4>
                <div className="relative pl-6 border-l-2 border-slate-700/20 dark:border-slate-200/10 space-y-6">
                  {statusSteps.map((step, idx) => {
                    const isDone = idx < currentIndex;
                    const isActive = idx === currentIndex;
                    const isFuture = idx > currentIndex;

                    let stepIconColor = darkMode ? 'text-slate-600 bg-slate-900 border-slate-800' : 'text-slate-400 bg-white border-slate-200';
                    if (isDone) stepIconColor = 'text-white bg-indigo-500 border-indigo-500 shadow-sm shadow-indigo-500/20';
                    if (isActive) stepIconColor = 'text-indigo-500 bg-indigo-500/10 border-indigo-500 font-bold scale-110 ring-4 ring-indigo-500/10';

                    return (
                      <div key={step.status} className="relative group flex items-start gap-4">
                        {/* Dot indicator aligned with border */}
                        <div
                          className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${
                            isDone
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : isActive
                              ? 'bg-indigo-500 border-indigo-500 ring-4 ring-indigo-500/20'
                              : darkMode
                              ? 'bg-slate-900 border-slate-700'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {isDone && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
                          {isActive && <span className="w-2 h-2 bg-white rounded-full animate-ping" />}
                        </div>

                        {/* Content description */}
                        <div className="flex-1 -mt-1">
                          <div className="flex items-center justify-between">
                            <h5
                              className={`text-sm font-bold ${
                                isActive
                                  ? 'text-indigo-400 font-semibold'
                                  : isDone
                                  ? darkMode
                                    ? 'text-slate-300'
                                    : 'text-slate-600'
                                  : darkMode
                                  ? 'text-slate-500'
                                  : 'text-slate-400'
                              }`}
                            >
                              {step.label}
                            </h5>
                            {/* Checkmark or Status info */}
                            {isDone && (
                              <span className="text-[10px] text-emerald-500 flex items-center gap-1 font-mono">
                                <CheckCircle className="w-3 h-3" /> Checked
                              </span>
                            )}
                            {isActive && (
                              <span className="text-[10px] text-indigo-400 font-mono font-semibold animate-pulse">
                                Underway
                              </span>
                            )}
                          </div>
                          <p
                            className={`text-xs mt-0.5 ${
                              isActive
                                ? darkMode
                                  ? 'text-slate-200'
                                  : 'text-slate-700'
                                : darkMode
                                ? 'text-slate-500'
                                : 'text-slate-400'
                            }`}
                          >
                            {step.desc}
                          </p>

                          {/* Render step notes if technician posted an update matching this status */}
                          {selectedBooking.updates.map((update, uIdx) => {
                            if (update.status === step.status && update.note) {
                              return (
                                <div
                                  key={uIdx}
                                  className={`mt-2 p-2.5 rounded-lg border text-xs font-sans italic relative ${
                                    darkMode
                                      ? 'bg-slate-950 border-slate-800 text-slate-300'
                                      : 'bg-indigo-50/40 border-indigo-100/55 text-slate-700'
                                  }`}
                                >
                                  <span className={`text-[10px] font-mono tracking-wide not-italic font-bold block mb-1 text-slate-400`}>
                                    TECH NOTE ({new Date(update.timestamp).toLocaleTimeString()}):
                                  </span>
                                  💬 "{update.note}"
                                </div>
                              );
                            }
                            return null;
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CRM Live Automated Service Notifications log */}
              <div className={`p-4 rounded-2xl border ${
                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200/60'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className={`text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    <Bell className="w-4 h-4 text-indigo-400 animate-swing" /> Auto Notifications
                  </h4>
                  <span className={`text-[9px] font-mono tracking-wider uppercase px-1.5 py-0.5 rounded ${
                    selectedBooking.notifications.length > 0 ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-600/10 text-slate-500'
                  }`}>
                    {selectedBooking.notifications.length} Logs
                  </span>
                </div>

                {selectedBooking.notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <Bell className="w-8 h-8 text-slate-600/40 mb-2" />
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'} italic`}>
                      No notifications generated yet. Change the simulated stage to trigger.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {selectedBooking.notifications
                      .slice()
                      .reverse()
                      .map((notify) => (
                        <div
                          key={notify.id}
                          className={`p-3 rounded-xl border text-xs transition-colors flex items-start gap-2.5 ${
                            notify.type === 'success'
                              ? darkMode
                                ? 'bg-emerald-950/20 border-emerald-900/30 text-emerald-300'
                                : 'bg-emerald-50 border-emerald-100/50 text-emerald-800'
                              : notify.type === 'alert'
                              ? darkMode
                                ? 'bg-rose-950/20 border-rose-900/30 text-rose-300'
                                : 'bg-rose-50 border-rose-100/55 text-rose-800'
                              : darkMode
                              ? 'bg-slate-900 border-slate-800 text-slate-300'
                              : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          <div className="mt-0.5">
                            {notify.type === 'success' ? (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-pulse" />
                            ) : notify.type === 'alert' ? (
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 block animate-ping" />
                            ) : (
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 block" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="leading-relaxed leading-normal">{notify.message}</p>
                            <span className="text-[9px] opacity-60 block mt-1 font-mono">
                              {new Date(notify.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className={`p-8 rounded-3xl text-center border ${
            darkMode ? 'bg-slate-900/20 border-slate-800/60' : 'bg-slate-50/50 border-slate-100 shadow-sm'
          }`}>
            <div className="max-w-xs mx-auto mb-4 py-4 flex flex-col items-center">
              <span className="p-3.5 bg-indigo-600/10 rounded-2xl text-indigo-500 mb-4 inline-block">
                <Search className="w-8 h-8 opacity-75" />
              </span>
              <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                Enter Tracking ID to Inspect Repair
              </h3>
              <p className={`text-xs mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Each television repair is given a direct tracking number. Enter yours above or select one of our interactive demos!
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
