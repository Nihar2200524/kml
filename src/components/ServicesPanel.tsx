import { Cpu, Settings, Tv, Layers, ArrowRight } from 'lucide-react';
import { SUPPORTED_SERVICES, TVService } from '../types';

interface ServicesPanelProps {
  onSelectService: (serviceId: string) => void;
  darkMode: boolean;
}

export default function ServicesPanel({ onSelectService, darkMode }: ServicesPanelProps) {
  const getIcon = (iconName: string, colorClass: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className={`w-8 h-8 ${colorClass}`} />;
      case 'Settings':
        return <Settings className={`w-8 h-8 ${colorClass}`} />;
      case 'Tv':
        return <Tv className={`w-8 h-8 ${colorClass}`} />;
      case 'Layers':
        return <Layers className={`w-8 h-8 ${colorClass}`} />;
      default:
        return <Tv className={`w-8 h-8 ${colorClass}`} />;
    }
  };

  return (
    <section id="services" className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
          darkMode ? 'bg-indigo-900/40 text-indigo-300' : 'bg-indigo-100 text-indigo-700'
        }`}>
          Expert Capabilities
        </span>
        <h2 className={`mt-4 text-3xl md:text-4xl font-sans font-bold tracking-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Our TV Technical Services
        </h2>
        <p className={`mt-3 text-base ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Our master technicians utilize state-of-the-art diagnostics and original OEM parts to restore display clarity and system-board operations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SUPPORTED_SERVICES.map((service) => {
          const isCircuit = service.id === 'circuit-repairs';
          const isParts = service.id === 'parts-replacement';
          const isPanel = service.id === 'panel-replacement';
          const accentColor = isCircuit
            ? 'text-emerald-500 bg-emerald-500/10'
            : isParts
            ? 'text-amber-500 bg-amber-500/10'
            : isPanel
            ? 'text-indigo-500 bg-indigo-500/10'
            : 'text-rose-500 bg-rose-500/10';

          const borderHover = isCircuit
            ? 'hover:border-emerald-500/50'
            : isParts
            ? 'hover:border-amber-500/50'
            : isPanel
            ? 'hover:border-indigo-500/50'
            : 'hover:border-rose-500/50';

          return (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                darkMode
                  ? `bg-slate-900/60 border-slate-800 ${borderHover} hover:shadow-lg hover:shadow-indigo-500/5`
                  : `bg-white border-slate-100 ${borderHover} hover:shadow-xl hover:shadow-indigo-500/5`
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl ${accentColor}`}>
                    {getIcon(service.iconName, service.id === 'circuit-repairs' ? 'text-emerald-500' : service.id === 'parts-replacement' ? 'text-amber-500' : service.id === 'panel-replacement' ? 'text-indigo-500' : 'text-rose-500')}
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-mono block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Est. Price</span>
                    <span className={`text-lg font-bold ${darkMode ? 'text-indigo-300' : 'text-indigo-600'}`}>{service.priceEstimate}</span>
                  </div>
                </div>

                <h3 className={`mt-5 text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{service.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{service.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-dashed border-slate-800/20 dark:border-slate-100/10 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className={`text-[10px] font-mono uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Avg. Repair Time</span>
                  <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{service.repairTime}</span>
                </div>
                <button
                  id={`btn-book-${service.id}`}
                  onClick={() => onSelectService(service.title)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${
                    darkMode
                      ? 'bg-slate-800 hover:bg-indigo-600 text-white hover:shadow-md'
                      : 'bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-800 hover:shadow-md'
                  }`}
                >
                  Book Instant Repair <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
