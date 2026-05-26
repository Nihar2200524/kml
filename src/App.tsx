import { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  ShieldCheck,
  Clock,
  Tv,
  Calendar,
  AlertCircle,
  Phone,
  MessageSquare,
  MapPin,
  Bell,
  CheckCircle,
  X,
  Play
} from 'lucide-react';
import Navbar from './components/Navbar';
import ServicesPanel from './components/ServicesPanel';
import Testimonials from './components/Testimonials';
import TrackingSection from './components/TrackingSection';
import AppointmentForm from './components/AppointmentForm';
import CustomerPortal from './components/CustomerPortal';
import LocationMap from './components/LocationMap';
import WhatsAppWidget from './components/WhatsAppWidget';
import { RepairBooking, RepairStatus, ServiceNotification } from './types';

// Preloaded detailed seed data for realistic tracking and customer portal operations
const DEFAULT_BOOKINGS: RepairBooking[] = [
  {
    id: 'DEMO-QLED-202',
    customerName: 'Sarah Peterson',
    customerPhone: '+1 (555) 791-0394',
    customerEmail: 'customer@example.com',
    tvBrandModel: 'Samsung 65" QN90A Neo QLED',
    serviceType: 'Panel (Screen) Replacement',
    description: 'Horizontal flashing lines appearing across lower panel half. Diagnostic check showed vertical grid failures.',
    status: 'Awaiting_Parts',
    scheduledDate: '2026-06-03',
    bookedAt: '2026-05-24T10:15:00Z',
    updates: [
      { status: 'Submitted', timestamp: '2026-05-24T10:15:00Z', note: 'Appointment requested via Web Portal.' },
      { status: 'Received', timestamp: '2026-05-25T08:30:00Z', note: 'Television carefully unpacked and mounted on desk 4. Enclosure labeled and logged.' },
      { status: 'Diagnosed', timestamp: '2026-05-25T14:45:00Z', note: 'Backlight voltage verified stable. Detected micro-crack along display panel rows. Needs full screen assembly.' },
      { status: 'Awaiting_Parts', timestamp: '2026-05-25T16:00:00Z', note: 'Neo QLED panel assembly ordered from certified OEM cargo transit under ref #8012.' }
    ],
    notifications: [
      { id: '1', message: 'Appointment lodged successfully under ticket reference DEMO-QLED-202.', timestamp: '2026-05-24T10:15:00Z', type: 'info', isRead: true },
      { id: '2', message: 'TV Package safely received at Workshop Desk 4. Visual intake inspection passed.', timestamp: '2026-05-25T08:31:00Z', type: 'success', isRead: true },
      { id: '3', message: 'ALERT: Diagnostics completed. Crack confirmed on screen matrices. Submitting parts order for Neo QLED OEM panel.', timestamp: '2026-05-25T14:46:00Z', type: 'alert', isRead: false },
      { id: '4', message: 'Samsung OEM panel order confirmed and dispatched by transit line.', timestamp: '2026-05-25T16:01:00Z', type: 'info', isRead: false }
    ]
  },
  {
    id: 'DEMO-OLED-404',
    customerName: 'Marcus Brody',
    customerPhone: '+1 (555) 304-1847',
    customerEmail: 'marcus.brody@example.com',
    tvBrandModel: 'LG 55" G1 Gallery OLED',
    serviceType: 'Circuit Level Repairs',
    description: "TV won't power up. Standard red indicator light is completely black under AC input.",
    status: 'In_Progress',
    scheduledDate: '2026-05-29',
    bookedAt: '2026-05-25T09:10:00Z',
    updates: [
      { status: 'Submitted', timestamp: '2026-05-25T09:10:00Z', note: 'Intended diagnostic drop off request.' },
      { status: 'Received', timestamp: '2026-05-25T11:40:00Z', note: 'Client drop off, logged under queue desk area C4.' },
      { status: 'Diagnosed', timestamp: '2026-05-26T08:10:00Z', note: 'Main SMPS power supply board fuse blown. Bridge rectifier short-circuit detected on input AC rails.' },
      { status: 'In_Progress', timestamp: '2026-05-26T09:00:00Z', note: 'Replacing short-circuit diodes and primary power transistor on power board.' }
    ],
    notifications: [
      { id: '1', message: 'Appointment ticket DEMO-OLED-404 registered.', timestamp: '2026-05-25T09:10:00Z', type: 'info', isRead: true },
      { id: '2', message: 'LG 55" television logged at front reception area.', timestamp: '2026-05-25T11:41:00Z', type: 'info', isRead: true },
      { id: '3', message: 'Diagnostics completed. Short diode verified on power lines. Estimating solder replacement.', timestamp: '2026-05-26T08:11:00Z', type: 'success', isRead: true },
      { id: '4', message: 'Intake to active soldering queue bench 1. Component soldering underway.', timestamp: '2026-05-26T09:01:00Z', type: 'info', isRead: false }
    ]
  },
  {
    id: 'DEMO-BOARD-111',
    customerName: 'Diana Ross',
    customerPhone: '+1 (555) 219-5834',
    customerEmail: 'customer@example.com',
    tvBrandModel: 'Sony Bravia 85X90K LED',
    serviceType: 'Repair of Mother Boards',
    description: "Audio plays perfectly but has no picture. Standard reboot shows fleeting Sony logo then collapses to black.",
    status: 'Testing',
    scheduledDate: '2026-05-27',
    bookedAt: '2026-05-23T11:00:00Z',
    updates: [
      { status: 'Submitted', timestamp: '2026-05-23T11:00:00Z', note: 'Home pickup requested and scheduled.' },
      { status: 'Received', timestamp: '2026-05-24T09:00:00Z', note: 'Courteous home pickup passed, returned to desk 7.' },
      { status: 'Diagnosed', timestamp: '2026-05-24T14:00:00Z', note: 'T-CON timing control chip overheating causing display frame reset safety shutoffs. Needs reflow and custom cooling adhesive pad.' },
      { status: 'In_Progress', timestamp: '2026-05-25T10:00:00Z', note: 'Reflow soldering timing logic processor. Custom carbon heat shielding thermal compound mounted.' },
      { status: 'Testing', timestamp: '2026-05-26T08:00:00Z', note: 'Active 24-hour heat-stress diagnostic loop sequence initiated. Panel drawing normal amperage.' }
    ],
    notifications: [
      { id: '1', message: 'Lodge confirmation #DEMO-BOARD-111 dispatched.', timestamp: '2026-05-23T11:00:00Z', type: 'info', isRead: true },
      { id: '2', message: 'Device arrival at Chilkalguda Lab Desk 2.', timestamp: '2026-05-24T09:05:00Z', type: 'info', isRead: true },
      { id: '3', message: 'Diagnostics complete: Overheated T-CON timing chip identified.', timestamp: '2026-05-24T14:05:00Z', type: 'success', isRead: true },
      { id: '4', message: 'Soldering and custom thermal shield compounds placed successfully.', timestamp: '2026-05-25T10:05:00Z', type: 'success', isRead: true },
      { id: '5', message: 'Initiated 24h stability video test loops.', timestamp: '2026-05-26T08:05:00Z', type: 'info', isRead: false }
    ]
  }
];

export default function App() {
  const darkMode = true;

  const [bookings, setBookings] = useState<RepairBooking[]>(() => {
    const saved = localStorage.getItem('tv_repair_bookings');
    return saved ? JSON.parse(saved) : DEFAULT_BOOKINGS;
  });

  const [selectedService, setSelectedService] = useState('');
  const [activeTrackingId, setActiveTrackingId] = useState('');

  // Self-fading visual CRM toast alert system
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'info' | 'success' | 'alert' }>({
    show: false,
    message: '',
    type: 'info',
  });

  useEffect(() => {
    localStorage.setItem('tv_repair_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Handle toast self-dismissal
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast((p) => ({ ...p, show: false }));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // Book repair appointment trigger (Generates customized code and initializes notification)
  const handleAddAppointment = (newAppt: {
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    tvBrandModel: string;
    serviceType: string;
    description: string;
    scheduledDate: string;
  }) => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrderId = `REP-TV-${randomSuffix}`;

    const newBooking: RepairBooking = {
      id: newOrderId,
      customerName: newAppt.customerName,
      customerPhone: newAppt.customerPhone,
      customerEmail: newAppt.customerEmail,
      tvBrandModel: newAppt.tvBrandModel,
      serviceType: newAppt.serviceType,
      description: newAppt.description,
      status: 'Submitted',
      scheduledDate: newAppt.scheduledDate,
      bookedAt: new Date().toISOString(),
      updates: [
        {
          status: 'Submitted',
          timestamp: new Date().toISOString(),
          note: 'Work Order successfully registered on digital intake platform.',
        },
      ],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          message: `Appointment scheduled successfully. Your unique Repair ID is ${newOrderId}. Keep this for lookups.`,
          timestamp: new Date().toISOString(),
          type: 'success',
          isRead: false,
        },
      ],
    };

    setBookings((prev) => [newBooking, ...prev]);
    setActiveTrackingId(newOrderId);

    // Show instant visual feedback
    setToast({
      show: true,
      message: `✨ NEW REPAIR RECORD LOGGED! ID: ${newOrderId} (Assigned to Diagnostics)`,
      type: 'success',
    });

    return newOrderId;
  };

  // State advancement engine simulator (Simulates automatic status alerts dynamically)
  const handleSimulateProgress = (bookingId: string) => {
    setBookings((prevBookings) =>
      prevBookings.map((b) => {
        if (b.id !== bookingId) return b;

        const keys: RepairStatus[] = [
          'Submitted',
          'Received',
          'Diagnosed',
          'In_Progress',
          'Awaiting_Parts',
          'Testing',
          'Ready_for_Pickup',
          'Completed',
        ];

        const currentIdx = keys.indexOf(b.status);
        if (currentIdx === keys.length - 1) {
          setToast({
            show: true,
            message: `Order ${b.id} is already fully completed.`,
            type: 'info',
          });
          return b;
        }

        const nextStatus = keys[currentIdx + 1];

        // Specific custom technician annotations and customer messages for realism
        let noteText = '';
        let notifyText = '';
        let type: 'info' | 'success' | 'alert' = 'info';

        switch (nextStatus) {
          case 'Received':
            noteText = 'TV unpacked, power and audio cords tested. Unit is scheduled on diagnostic bench.';
            notifyText = `Intake automated update: We have received your ${b.tvBrandModel} in our testing bay. Visual inspection passed.`;
            type = 'info';
            break;
          case 'Diagnosed':
            noteText = 'Component diagnosis complete. Liquid crystals and polarizers verified stable. Main timing controller chip requires heat replacement.';
            notifyText = `Intake diagnostics complete: Timing board refitting required on your ${b.tvBrandModel}. Est: $80 - $180.`;
            type = 'alert';
            break;
          case 'In_Progress':
            noteText = 'Solder flux placed. Precision hot-air reflow of T-CON processors initiated.';
            notifyText = `Repair under progress: Micro-soldering of internal microprocessor controller rows initiated for ${b.id}.`;
            type = 'info';
            break;
          case 'Awaiting_Parts':
            noteText = 'OEM replacement capacitors secured. Delivery transit tracked on logistics bay 2.';
            notifyText = `Carrier Alert: Secured premium certified parts for ${b.tvBrandModel}. En route to labor bench.`;
            type = 'alert';
            break;
          case 'Testing':
            noteText = 'Display signals stable. Standard 12-hour high brightness voltage endurance stress loop initiated.';
            notifyText = `Diagnostics verification: Micro-soldering passed. Testing stability voltage parameters on ${b.id}.`;
            type = 'success';
            break;
          case 'Ready_for_Pickup':
            noteText = 'Stress tests cleared. Display output matches factory specs. Remote cleaned, invoice prepared.';
            notifyText = `Ready for Pickup: Restored successfully! Visit Sridevi Theatre Lane Chilkalguda to collect your display. Standard 30-day warranty card active.`;
            type = 'success';
            break;
          case 'Completed':
            noteText = 'TV safely gathered by client. Warranty seal placed. Service log closed.';
            notifyText = `Secure Handover Complete. Technical warranty is registered for 30 days. Thank you for choosing us!`;
            type = 'success';
            break;
        }

        const newNotification: ServiceNotification = {
          id: `notify-${Date.now()}-${Math.random()}`,
          message: notifyText,
          timestamp: new Date().toISOString(),
          type,
          isRead: false,
        };

        // Notify client visually
        setToast({
          show: true,
          message: `📢 AUTO-CRM UPDATE: ${nextStatus.replace('_', ' ')}: "${notifyText}"`,
          type,
        });

        return {
          ...b,
          status: nextStatus,
          updates: [
            ...b.updates,
            {
              status: nextStatus,
              timestamp: new Date().toISOString(),
              note: noteText,
            },
          ],
          notifications: [...b.notifications, newNotification],
        };
      })
    );
  };

  // Direct service card clicks can prefill the appointment dropdown options
  const handleSelectServiceLine = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const element = document.getElementById('book');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors ${
      darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Dynamic Toast Alerts Alert System Overlay */}
      {toast.show && (
        <div id="toast-banner-overlay" className="fixed top-20 right-4 left-4 sm:left-auto sm:w-[420px] z-50 animate-slide-in select-none">
          <div className={`p-4 rounded-2xl shadow-2xl border flex items-start gap-3 backdrop-blur-md ${
            toast.type === 'success'
              ? 'bg-emerald-600/90 text-white border-emerald-500 shadow-emerald-500/20'
              : toast.type === 'alert'
              ? 'bg-rose-600/90 text-white border-rose-500 shadow-rose-500/20'
              : 'bg-indigo-600/95 text-white border-indigo-500 shadow-indigo-500/20'
          }`}>
            <Bell className="w-5 h-5 shrink-0 mt-0.5 animate-bounce" />
            <div className="flex-1">
              <span className="text-[10px] font-mono uppercase tracking-widest font-black block">Live CRM Notification Triggered</span>
              <p className="text-xs mt-0.5 leading-relaxed font-sans">{toast.message}</p>
            </div>
            <button
              id="btn-toast-dismiss"
              onClick={() => setToast((p) => ({ ...p, show: false }))}
              className="p-1 hover:opacity-80 transition-opacity"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Styled top navigation bar */}
      <Navbar darkMode={darkMode} />

      {/* Hero Visual Presentation block */}
      <section className="relative py-20 px-4 md:px-8 text-center max-w-5xl mx-auto overflow-hidden">
        {/* Glow backdrop ornaments */}
        <div className={`absolute -top-24 left-1/2 -translate-x-1/2 w-[340px] md:w-[600px] h-[340px] rounded-full blur-[110px] opacity-20 pointers-events-none ${
          darkMode ? 'bg-indigo-500' : 'bg-indigo-400'
        }`} />

        <div className="relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-600/10 text-indigo-400 border border-indigo-500/10 mb-6">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" /> Premium Component Level Laboratories
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-black tracking-tight leading-none">
            Expert TV Diagnosis & <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Precision Repair
            </span>
          </h1>

          <p className={`mt-6 text-base md:text-lg max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Don’t trash your high-end displays. Our master engineering technicians specialize in micro-soldering, timing board timing signals correction, panel assemblies, and circuit reflows.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              id="hero-btn-book"
              onClick={() => {
                const el = document.getElementById('book');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98] cursor-pointer"
            >
              Schedule Priority Diagnostic Intake
            </button>
            <button
              id="hero-btn-track"
              onClick={() => {
                const el = document.getElementById('tracking');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-6 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                darkMode
                  ? 'border-slate-800 hover:border-slate-700 bg-slate-900/40 text-slate-350 hover:text-white'
                  : 'border-slate-200 hover:bg-slate-100 bg-white text-slate-750'
              }`}
            >
              Track Ongoing Repair status
            </button>
          </div>
        </div>
      </section>

      {/* Trust factors metrics line */}
      <section className={`py-6 border-y ${
        darkMode ? 'bg-slate-950/60 border-slate-900' : 'bg-slate-100/50 border-slate-150'
      }`}>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center select-none">
          <div className="flex flex-col items-center">
            <Award className="w-5 h-5 text-indigo-400 mb-1" />
            <span className={`text-xs font-bold block ${darkMode ? 'text-white' : 'text-slate-850'}`}>Master Certified Techs</span>
            <span className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>ESA Board Assembly Approved</span>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-emerald-500 mb-1" />
            <span className={`text-xs font-bold block ${darkMode ? 'text-white' : 'text-slate-850'}`}>30-Day Guarantee</span>
            <span className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>On all motherboard soldering</span>
          </div>
          <div className="flex flex-col items-center">
            <Clock className="w-5 h-5 text-amber-500 mb-1" />
            <span className={`text-xs font-bold block ${darkMode ? 'text-white' : 'text-slate-850'}`}>24h Rapid Diagnostic</span>
            <span className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Oscilloscope testing benches</span>
          </div>
          <div className="flex flex-col items-center">
            <Tv className="w-5 h-5 text-indigo-400 mb-1" />
            <span className={`text-xs font-bold block ${darkMode ? 'text-white' : 'text-slate-850'}`}>All Brands Handled</span>
            <span className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Sony, LG, Samsung & more</span>
          </div>
        </div>
      </section>

      {/* Core services offered component */}
      <ServicesPanel onSelectService={handleSelectServiceLine} darkMode={darkMode} />

      {/* Verified Client Testimonials Section */}
      <Testimonials darkMode={darkMode} />

      {/* Live tracking system component */}
      <TrackingSection
        bookings={bookings}
        activeTrackingId={activeTrackingId}
        setActiveTrackingId={setActiveTrackingId}
        onSimulateProgress={handleSimulateProgress}
        darkMode={darkMode}
      />

      {/* Priority repair scheduling component */}
      <AppointmentForm
        onAddAppointment={handleAddAppointment}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
        darkMode={darkMode}
      />

      {/* Secure CRM customer portal panel */}
      <CustomerPortal
        bookings={bookings}
        activeTrackingId={activeTrackingId}
        setActiveTrackingId={setActiveTrackingId}
        onSimulateProgress={handleSimulateProgress}
        darkMode={darkMode}
      />

      {/* Visual Google location mapping component */}
      <LocationMap darkMode={darkMode} />

      {/* Elegant CTA floating WhatsApp chatbot Support Widget */}
      <WhatsAppWidget darkMode={darkMode} />

      {/* Workspace Footer parameters */}
      <footer className={`py-12 border-t text-xs ${
        darkMode ? 'bg-slate-950 border-slate-900 text-slate-500' : 'bg-slate-55 text-slate-500 border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Brand logotype */}
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <div className="p-1.5 bg-indigo-600 rounded-lg text-white">
                <Tv className="w-4 h-4" />
              </div>
              <span className={`font-bold font-sans tracking-wide uppercase ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                S. Narender Kumar TV Repairs
              </span>
            </div>
            <p className="leading-relaxed">
              Leading component-level motherboard and display repair laboratory under master engineer S. Narender Kumar. Restoring smart televisions and high-end screens.
            </p>
          </div>

          {/* Operating hours parameters */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className={`font-bold uppercase tracking-wider mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-800'}`}>
              LABORATORY HOURS
            </h4>
            <div className="space-y-1">
              <p>Monday – Sunday: <strong className={darkMode ? 'text-slate-350' : 'text-slate-700'}>10:00 AM – 9:00 PM</strong></p>
              <p className="italic text-emerald-500 font-semibold text-[11px]">Open on all days</p>
            </div>
          </div>

          {/* Contacts parameters */}
          <div className="flex flex-col items-center md:items-end">
            <h4 className={`font-bold uppercase tracking-wider mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-800'}`}>
              DIAL OR INTAKE
            </h4>
            <div className="space-y-1 text-center md:text-right">
              <p className="flex items-center justify-center md:justify-end gap-1.5">
                <Phone className="w-3.5 h-3.5 text-indigo-400" /> +91 7386404277
              </p>
              <p className="flex items-center justify-center md:justify-end gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp: 7386404277
              </p>
              <p className="flex items-center justify-center md:justify-end gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-500" /> Sridevi theatre lane chilkalguda
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8 pt-6 border-t border-slate-800/20 dark:border-slate-100/10 text-center text-[10px] opacity-75">
          <p>© {new Date().getFullYear()} S. Narender Kumar TV Service Laboratories. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
