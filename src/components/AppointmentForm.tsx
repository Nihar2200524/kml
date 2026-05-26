import React, { useState } from 'react';
import { Calendar, Tv, User, Phone, Mail, FileText, Check, ArrowRight, X } from 'lucide-react';
import { SUPPORTED_SERVICES } from '../types';

interface AppointmentFormProps {
  onAddAppointment: (newBooking: {
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    tvBrandModel: string;
    serviceType: string;
    description: string;
    scheduledDate: string;
  }) => string; // Returns the newly created Order ID
  selectedService: string;
  setSelectedService: (service: string) => void;
  darkMode: boolean;
}

export default function AppointmentForm({
  onAddAppointment,
  selectedService,
  setSelectedService,
  darkMode,
}: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    brandModel: '',
    description: '',
    date: '',
    notifyAgree: true,
  });

  const [bookingResult, setBookingResult] = useState<string | null>(null);

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      brandModel: '',
      description: '',
      date: '',
      notifyAgree: true,
    });
    setBookingResult(null);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, notifyAgree: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.brandModel) {
      alert('Please fill out all required fields.');
      return;
    }

    const orderId = onAddAppointment({
      customerName: formData.name,
      customerPhone: formData.phone,
      customerEmail: formData.email,
      tvBrandModel: formData.brandModel,
      serviceType: selectedService || 'General Diagnosis & Testing',
      description: formData.description || 'General display diagnosis needed.',
      scheduledDate: formData.date,
    });

    setBookingResult(orderId);

    // Direct text redirection to S. Narender Kumar's WhatsApp
    const supportPhone = '917386404277';
    const messageText = `*New TV Repair Intake Booked* 📺\n\n` +
      `• *Repair Ticket ID:* ${orderId}\n` +
      `• *Name:* ${formData.name}\n` +
      `• *Phone:* ${formData.phone}\n` +
      `• *Email:* ${formData.email || 'N/A'}\n` +
      `• *TV Brand & Model:* ${formData.brandModel}\n` +
      `• *Preferred Date:* ${formData.date || 'N/A'}\n` +
      `• *Requested Service:* ${selectedService || 'General Diagnosis & Testing'}\n` +
      `• *Symptom/Description:* ${formData.description || 'None provided'}`;

    const encoded = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${supportPhone}?text=${encoded}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="book" className="py-16 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Descriptive column */}
        <div className="lg:col-span-2 flex flex-col justify-center">
          <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full self-start ${
            darkMode ? 'bg-indigo-900/40 text-indigo-300' : 'bg-indigo-100 text-indigo-700'
          }`}>
            Work Order Intake
          </span>
          <h2 className={`mt-4 text-3xl md:text-4xl font-sans font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Schedule Your Professional Repair
          </h2>
          <p className={`mt-4 text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Book an appointment within minutes. Our diagnostics lab will inspect the backlights, power rails, driver microprocessors, and logic ports to locate the precise failure vector.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl mt-0.5">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Authorized Parts Only</h4>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  We only purchase and fit genuine OEM panels and premium semiconductors.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-xl mt-0.5">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>30-Day Secure Warranty</h4>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Every board-level repair and screen placement is covered against defects.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-500/10 text-purple-500 rounded-xl mt-0.5">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Automated CRM Client Portal</h4>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Check visual progress, review technician diagnostic comments, and track parts shipments instantly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form container */}
        <div className="lg:col-span-3">
          <div className={`p-6 md:p-8 rounded-3xl border relative ${
            darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-100 shadow-md'
          }`}>
            {bookingResult ? (
              /* Success screen upon registration */
              <div id="booking-success-view" className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Television Booked Successfully!
                </h3>
                <p className={`mt-3 text-sm max-w-md mx-auto leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  We have lodged your repair ticket. Please retain this unique Repair ID for status lookups, portal sign-in, and service notifications:
                </p>

                <div className={`my-6 py-4 px-6 rounded-2xl border border-dashed font-mono text-xl font-bold inline-block tracking-wider ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-indigo-400' : 'bg-slate-50 border-indigo-200 text-indigo-700'
                }`}>
                  {bookingResult}
                </div>

                <p className={`text-xs mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  An automated service notification has been queued for your status tracker.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button
                    id="btn-track-success"
                    onClick={() => {
                      // Navigate to tracker automatically
                      const el = document.getElementById('tracking');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center gap-2 transition-all cursor-pointer"
                  >
                    Go Track Status <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    id="btn-book-other"
                    onClick={resetForm}
                    className={`px-6 py-3 rounded-xl font-medium text-xs transition-all border ${
                      darkMode ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Register Another TV
                  </button>
                </div>
              </div>
            ) : (
              /* Core Form */
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Repair Intake Form
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Your Full Name *
                    </label>
                    <div className="relative">
                      <input
                        id="form-input-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Liam Anderson"
                        className={`w-full py-2.5 pl-10 pr-4 rounded-xl border text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white focus:bg-slate-950' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                      <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        id="form-input-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +1 (555) 019-2834"
                        className={`w-full py-2.5 pl-10 pr-4 rounded-xl border text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white focus:bg-slate-950' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                      <Phone className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        id="form-input-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. liam@example.com"
                        className={`w-full py-2.5 pl-10 pr-4 rounded-xl border text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white focus:bg-slate-950' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                      <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    </div>
                  </div>

                  {/* Date selection */}
                  <div>
                    <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Preferred Diagnostic At
                    </label>
                    <div className="relative">
                      <input
                        id="form-input-date"
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className={`w-full py-2.5 pl-10 pr-4 rounded-xl border text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white focus:bg-slate-950' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                      <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* TV Model info */}
                  <div>
                    <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      TV Brand & Model *
                    </label>
                    <div className="relative">
                      <input
                        id="form-input-brand"
                        type="text"
                        name="brandModel"
                        required
                        value={formData.brandModel}
                        onChange={handleInputChange}
                        placeholder="e.g. Sony Bravia 65A90J OLED"
                        className={`w-full py-2.5 pl-10 pr-4 rounded-xl border text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white focus:bg-slate-950' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                      <Tv className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    </div>
                  </div>

                  {/* Required service */}
                  <div>
                    <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Required Service Line
                    </label>
                    <div className="relative">
                      <select
                        id="form-select-service"
                        name="service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className={`w-full py-2.5 pl-4 pr-10 rounded-xl border text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 appearance-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      >
                        <option value="">-- General Diagnosis & Testing --</option>
                        {SUPPORTED_SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-3.5 top-3.5 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent dark:border-t-slate-400 border-t-slate-600 w-0 h-0" />
                    </div>
                  </div>
                </div>

                {/* Symptom descriptions */}
                <div>
                  <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Describe Symptoms / TV Failures
                  </label>
                  <div className="relative">
                    <textarea
                      id="form-textarea-desc"
                      name="description"
                      rows={3}
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="e.g. Blinking red light code error, or screen flickers green under HDMI inputs."
                      className={`w-full py-3 pl-10 pr-4 rounded-xl border text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                        darkMode ? 'bg-slate-900 border-slate-800 text-white focus:bg-slate-950' : 'bg-white border-slate-200 text-slate-900'
                      }`}
                    />
                    <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  </div>
                </div>

                {/* Automation subscription setup */}
                <div className="flex items-start gap-3 select-none">
                  <input
                    id="form-checkbox-notify"
                    type="checkbox"
                    checked={formData.notifyAgree}
                    onChange={handleCheckboxChange}
                    className="mt-1 rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 dark:bg-slate-850 dark:border-slate-800"
                  />
                  <label htmlFor="form-checkbox-notify" className={`text-xs leading-normal cursor-pointer ${
                    darkMode ? 'text-slate-350' : 'text-slate-600'
                  }`}>
                    <strong>Enable Automated Service Notifications</strong>. I would like to receive live web dashboard updates and mock notification emails detailing parts replacement, calibration finishes, and pickup readies.
                  </label>
                </div>

                {/* Submit button */}
                <button
                  id="btn-book-submit"
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
                >
                  Book Priority Service Intake
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
