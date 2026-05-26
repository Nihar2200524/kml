import { useState } from 'react';
import { MessageSquare, Send, X, ShieldAlert } from 'lucide-react';

interface WhatsAppWidgetProps {
  darkMode: boolean;
}

export default function WhatsAppWidget({ darkMode }: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [msgText, setMsgText] = useState('');

  // Default support phone (demo format)
  const SUPPORT_PHONE = '917386404277';

  const defaultTemplates = [
    'Hi, my smart TV won’t turn on, blinking red light code.',
    'Hi, do you have panel screen replacements for Sony OLEDs?',
    'Hi, can you repair structural damage or audio board chips?',
  ];

  const handleSendMessage = (textToSend: string) => {
    const finalMsg = textToSend.trim();
    if (!finalMsg) return;

    // Encode message for WhatsApp API URL
    const encoded = encodeURIComponent(finalMsg);
    const whatsappUrl = `https://wa.me/${SUPPORT_PHONE}?text=${encoded}`;

    // Deep link redirection (respect iframe and link policies)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setMsgText('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none">
      {/* Pop-up Conversation Frame */}
      {isOpen ? (
        <div className={`w-[325px] rounded-3xl overflow-hidden shadow-2xl border transition-all duration-300 flex flex-col ${
          darkMode
            ? 'bg-slate-900 border-slate-800 text-slate-100 shadow-emerald-950/20'
            : 'bg-white border-slate-200 text-slate-900 shadow-emerald-950/10'
        }`}>
          {/* Header */}
          <div className="bg-emerald-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-emerald-600 rounded-full animate-pulse" />
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold font-sans">S. Narender Kumar Support</h4>
                <p className="text-[10px] opacity-90">Avg. response rate: 5 mins</p>
              </div>
            </div>
            <button
              id="btn-whatsapp-close"
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-emerald-700 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Container Area */}
          <div className={`p-4 flex-1 space-y-3 max-h-[290px] overflow-y-auto ${
            darkMode ? 'bg-slate-950' : 'bg-slate-50'
          }`}>
            <div className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[85%] ${
              darkMode ? 'bg-slate-900 text-slate-300' : 'bg-white text-slate-700 shadow-sm'
            }`}>
              👋 Hello! Thanks for reaching out to the TV Service Workshop. How can we help you restore your display today?
            </div>

            {/* Template shortcuts */}
            <div className="space-y-2 pt-2">
              <span className={`text-[9px] font-mono tracking-wider font-bold block ${darkMode ? 'text-slate-550' : 'text-slate-450'}`}>
                CLICK TO SEND QUICK HELLO:
              </span>
              {defaultTemplates.map((template, idx) => (
                <button
                  id={`btn-wa-template-${idx}`}
                  key={idx}
                  onClick={() => handleSendMessage(template)}
                  className={`w-full text-left p-2 rounded-xl text-xs transition-colors border select-text ${
                    darkMode
                      ? 'bg-slate-900 hover:bg-slate-850 hover:border-emerald-500/30 border-slate-800 text-slate-300'
                      : 'bg-white hover:bg-slate-100 hover:border-emerald-500/30 border-slate-200 text-slate-750'
                  }`}
                >
                  💬 {template}
                </button>
              ))}
            </div>
          </div>

          {/* Form Message Composer Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(msgText);
            }}
            className={`p-3 border-t flex items-center gap-2 ${
              darkMode ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-150'
            }`}
          >
            <input
              id="input-whatsapp-msg"
              type="text"
              value={msgText}
              onChange={(e) => setMsgText(e.target.value)}
              placeholder="Type your question..."
              className={`flex-1 py-2 px-3.5 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            />
            <button
              id="btn-whatsapp-send"
              type="submit"
              className="p-2 justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        /* Floating Widget Bubble */
        <button
          id="btn-whatsapp-widget"
          onClick={() => setIsOpen(true)}
          className="py-3 px-4 bg-emerald-600 hover:bg-emerald-550 text-white hover:shadow-emerald-500/20 rounded-full shadow-2xl transition-all duration-300 flex items-center gap-2 cursor-pointer hover:scale-105"
        >
          <MessageSquare className="w-5 h-5 flex-shrink-0" />
          <span className="text-xs font-semibold uppercase font-sans tracking-wide whitespace-nowrap text-emerald-50">
            Chat on WhatsApp
          </span>
        </button>
      )}
    </div>
  );
}
