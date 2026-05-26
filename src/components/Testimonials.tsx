import React from 'react';
import { Star, MessageSquare, Quote, CheckCircle2 } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  serviceType: string;
  quote: string;
  rating: number;
  date: string;
}

interface TestimonialsProps {
  darkMode: boolean;
}

export default function Testimonials({ darkMode }: TestimonialsProps) {
  const reviews: Testimonial[] = [
    {
      id: 'test-1',
      name: 'Anand Rao',
      serviceType: 'Repair of Mother Boards',
      quote: 'My Sony Bravia had a blinking red light code and other labs declared it dead. S. Narender Kumar diagnosed the logic processor failure, reflowed the board, and had it running prime within 48 hours. Absolute genius!',
      rating: 5,
      date: 'May 2026',
    },
    {
      id: 'test-2',
      name: 'Priya Reddy',
      serviceType: 'Panel (Screen) Replacement',
      quote: 'Flawless panel alignment and screen replacement on my LG OLED. Original factory brightness is back, and the 30-day secure warranty card was handed over on pickup. Highly professional work.',
      rating: 5,
      date: 'May 2026',
    },
    {
      id: 'test-3',
      name: 'Mohammed Ali',
      serviceType: 'Broken Parts Replacement',
      quote: 'Replaced my short-circuited HDMI ports and power components perfectly. Clean workspace in Chilkalguda, quick turnaround, and incredibly humble response over WhatsApp chat.',
      rating: 5,
      date: 'April 2026',
    },
    {
      id: 'test-4',
      name: 'K. Venkat Prasad',
      serviceType: 'General Display Diagnostics',
      quote: 'They tracked down a micro-voltage leak in my television backlights that other local shops missed. S. Narender Kumar leads a prime diagnostics laboratory. High response rate and stellar service.',
      rating: 5,
      date: 'April 2026',
    },
  ];

  return (
    <section id="testimonials" className="py-16 px-4 md:px-8 max-w-7xl mx-auto border-t border-slate-800/10 dark:border-slate-100/10">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
          darkMode ? 'bg-indigo-900/40 text-indigo-300' : 'bg-indigo-100 text-indigo-700'
        }`}>
          Trusted by the Community
        </span>
        <h2 className={`mt-4 text-3xl md:text-4xl font-sans font-bold tracking-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          What Our Clients Say
        </h2>
        <p className={`mt-3 text-base ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Read verified feedback from home users and business clients who trusted our component-level TV repair laboratory.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviews.map((t) => (
          <div
            key={t.id}
            id={`testimonial-card-${t.id}`}
            className={`p-5 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
              darkMode
                ? 'bg-slate-900/60 border-slate-800 hover:border-indigo-500/30 shadow-md shadow-slate-950/20'
                : 'bg-white border-slate-100 hover:border-indigo-500/30 shadow-sm hover:shadow-md'
            }`}
          >
            <div>
              {/* Rating Star Row */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Quote text */}
              <div className="relative">
                <Quote className="absolute -top-1 -left-1 w-8 h-8 opacity-5 text-indigo-500 pointer-events-none" />
                <p className={`text-xs leading-relaxed italic relative z-10 ${
                  darkMode ? 'text-slate-300' : 'text-slate-650'
                }`}>
                  "{t.quote}"
                </p>
              </div>
            </div>

            {/* Author details */}
            <div className="mt-5 pt-3.5 border-t border-dashed border-slate-800/10 dark:border-slate-100/10 flex items-center justify-between">
              <div>
                <h4 className={`text-xs font-bold leading-none ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                  {t.name}
                </h4>
                <div className="flex items-center gap-1 mt-1 text-[10px] opacity-75">
                  <span className={`font-semibold ${darkMode ? 'text-indigo-350' : 'text-indigo-650'}`}>
                    {t.serviceType}
                  </span>
                </div>
              </div>
              
              <div className="text-right">
                <span className={`text-[9px] font-mono block leading-none ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {t.date}
                </span>
                <span className="text-[9px] text-emerald-500 font-bold block mt-1 flex items-center gap-0.5 justify-end">
                  <CheckCircle2 className="w-2.5 h-2.5" /> Verified
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
