import React, { useState } from 'react';
import { User, Bell, ChevronRight, CheckCircle2, ShieldCheck, Cpu, RefreshCw, Smartphone, Key } from 'lucide-react';
import { RepairBooking, RepairStatus } from '../types';

interface CustomerPortalProps {
  bookings: RepairBooking[];
  activeTrackingId: string;
  setActiveTrackingId: (id: string) => void;
  onSimulateProgress: (bookingId: string) => void;
  darkMode: boolean;
}

export default function CustomerPortal({
  bookings,
  activeTrackingId,
  setActiveTrackingId,
  onSimulateProgress,
  darkMode,
}: CustomerPortalProps) {
  // Simple portal simulation login
  const [userEmail, setUserEmail] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [portalError, setPortalError] = useState('');

  // Default login with preloaded demo user email "customer@example.com" or new registered ones!
  const handlePortalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const email = userEmail.trim().toLowerCase();
    if (!email) {
      setPortalError('Please specify your registered email.');
      return;
    }

    const matches = bookings.filter((b) => b.customerEmail.toLowerCase() === email);
    if (matches.length > 0) {
      setIsLoggedIn(true);
      setPortalError('');
    } else {
      setPortalError(
        'Email address not found in active records. Try booking a repair, or sign in with demo email: customer@example.com'
      );
    }
  };

  const currentClientEmail = isLoggedIn ? userEmail.trim().toLowerCase() : 'customer@example.com';
  const clientBookings = bookings.filter(
    (b) => b.customerEmail.toLowerCase() === currentClientEmail
  );

  const getStatusBadgeColor = (status: RepairStatus) => {
    switch (status) {
      case 'Submitted':
        return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'Received':
        return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'Diagnosed':
        return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
      case 'In_Progress':
        return 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20';
      case 'Awaiting_Parts':
        return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      case 'Testing':
        return 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20';
      case 'Ready_for_Pickup':
        return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/25 animate-pulse';
      case 'Completed':
        return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
      default:
        return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <section id="portal" className="py-16 px-4 md:px-8 max-w-7xl mx-auto border-t border-slate-800/10 dark:border-slate-100/10">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
          darkMode ? 'bg-indigo-900/40 text-indigo-300' : 'bg-indigo-100 text-indigo-700'
        }`}>
          Secure Client Area
        </span>
        <h2 className={`mt-4 text-3xl md:text-4xl font-sans font-bold tracking-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Customer Service Portal
        </h2>
        <p className={`mt-3 text-base ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Securely review your active equipment log, check notification preferences, download repair invoices, and trigger mock update notifications.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {!isLoggedIn ? (
          /* Portal Login Gate */
          <div className={`p-8 rounded-3xl border ${
            darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-100 shadow-md'
          }`}>
            <div className="max-w-md mx-auto py-6">
              <div className="w-12 h-12 bg-indigo-600/10 text-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                <Key className="w-6 h-6" />
              </div>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Sign In to Your Workspace Portal
              </h3>
              <p className={`text-xs mt-2 mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-500'} leading-relaxed`}>
                Enter your registered repair email address to launch your workspace. To test the dashboard immediately, type the demo email below:
              </p>

              <form onSubmit={handlePortalLogin} className="space-y-4">
                <div>
                  <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Account Registered Email
                  </label>
                  <input
                    id="portal-login-email"
                    type="email"
                    required
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="customer@example.com (or your email)"
                    className={`w-full py-2.5 px-4 rounded-xl border text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                  {portalError && (
                    <p className="mt-2 text-xs text-rose-500 font-medium">
                      ⚠️ {portalError}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    id="btn-portal-signin"
                    type="submit"
                    className="flex-1 py-3 justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center gap-2 transition-all cursor-pointer"
                  >
                    Enter Workspace Portal
                  </button>
                  <button
                    id="btn-portal-demo"
                    type="button"
                    onClick={() => {
                      setUserEmail('customer@example.com');
                      setIsLoggedIn(true);
                      setPortalError('');
                    }}
                    className={`px-4 py-3 rounded-xl border text-xs font-medium transition-colors ${
                      darkMode ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Use Demo Account
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          /* Logged In Portal Panel */
          <div
            id="portal-logged-in-view"
            className={`p-6 md:p-8 rounded-3xl border ${
              darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-150 shadow-md'
            }`}
          >
            {/* User welcome bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-dashed border-slate-800/10 dark:border-slate-100/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
                  {currentClientEmail.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Welcome Back, {clientBookings[0]?.customerName || 'Loyal Customer'}
                  </h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Active Client Email: <span className="font-mono">{currentClientEmail}</span>
                  </p>
                </div>
              </div>

              <button
                id="btn-portal-signout"
                onClick={() => {
                  setIsLoggedIn(false);
                  setUserEmail('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                  darkMode ? 'border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Sign Out
              </button>
            </div>

            {/* Portal stats cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
              <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-950 border-slate-800/50' : 'bg-slate-50 border-slate-200/50'}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Total TV Workorders</span>
                  <Cpu className="w-4 h-4 text-indigo-400" />
                </div>
                <span className={`text-2xl font-bold block mt-2 ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                  {clientBookings.length}
                </span>
              </div>

              <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-950 border-slate-800/50' : 'bg-slate-50 border-slate-200/50'}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Repair Status updates</span>
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                </div>
                <span className={`text-2xl font-bold block mt-2 ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                  {clientBookings.some((b) => b.status === 'Ready_for_Pickup') ? '1 READY' : 'IN DIAGNOSIS'}
                </span>
              </div>

              <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-950 border-slate-800/50' : 'bg-slate-50 border-slate-200/50'}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Status Notification logs</span>
                  <Bell className="w-4 h-4 text-emerald-500" />
                </div>
                <span className={`text-2xl font-bold block mt-2 text-emerald-400`}>
                  {clientBookings.reduce((acc, b) => acc + (b.notifications?.length || 0), 0)} Sent
                </span>
              </div>
            </div>

            {/* List of customer's registered televisions */}
            <div>
              <h4 className={`text-xs font-bold font-mono uppercase tracking-wider mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                My Registered TV Repairs ({clientBookings.length})
              </h4>

              <div className="space-y-4">
                {clientBookings.map((b) => (
                  <div
                    key={b.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      darkMode ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-150 shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold font-mono ${darkMode ? 'text-white' : 'text-slate-900'}`}>{b.id}</span>
                          <span className={`text-[10px] px-2 py-0.5 font-bold rounded border uppercase font-mono ${getStatusBadgeColor(b.status)}`}>
                            {b.status.replace('_', ' ')}
                          </span>
                        </div>
                        <h5 className={`text-sm font-semibold mt-1.5 ${darkMode ? 'text-slate-200' : 'text-slate-850'}`}>
                          {b.tvBrandModel}
                        </h5>
                        <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Service Line: <span className="font-semibold">{b.serviceType}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          id={`btn-portal-track-${b.id}`}
                          onClick={() => {
                            setActiveTrackingId(b.id);
                            // Scroll to tracker
                            const el = document.getElementById('tracking');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                            darkMode ? 'bg-slate-900 hover:bg-slate-800 text-indigo-300' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'
                          }`}
                        >
                          View Direct Tracker <ChevronRight className="w-3.5 h-3.5 inline" />
                        </button>

                        <button
                          id={`btn-portal-simulate-${b.id}`}
                          onClick={() => onSimulateProgress(b.id)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-1 transition-colors`}
                          title="Click to simulate next development phase"
                        >
                          <RefreshCw className="w-3 h-3 animate-spin-slow" /> Push Next Stage
                        </button>
                      </div>
                    </div>

                    {/* Show last notification line */}
                    {b.notifications && b.notifications.length > 0 && (
                      <div className={`mt-4 p-3 rounded-xl text-xs border flex items-center gap-2.5 ${
                        darkMode ? 'bg-slate-900 border-slate-850 text-slate-350' : 'bg-slate-50 border-slate-100 text-slate-650'
                      }`}>
                        <Bell className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="truncate flex-1">
                          <strong>Latest Automatic Ping:</strong> "{b.notifications[b.notifications.length - 1].message}"
                        </span>
                        <span className="text-[10px] font-mono opacity-60">
                          {new Date(b.notifications[b.notifications.length - 1].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
