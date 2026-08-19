import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, CheckCircle2, ShieldCheck, HelpCircle, Sparkles } from 'lucide-react';
import { Language, SiteSettings } from '../types';
import { submitContactMessage } from '../services/api';

interface ContactSectionProps {
  language: Language;
  isDarkMode?: boolean;
  siteSettings?: SiteSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ language, isDarkMode = true, siteSettings }) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [subject, setSubject] = useState('General');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<{ id: string; message: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phoneNumber.trim() || !message.trim()) {
      setErrorMsg(language === 'am' ? 'እባክዎን ሁሉንም አስፈላጊ መረጃዎች ይሙሉ።' : 'Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await submitContactMessage({
        fullName,
        phoneNumber,
        subject,
        message
      });

      if (res.success) {
        setSubmittedTicket({
          id: res.ticketId || `TKT-${Math.floor(Math.random() * 899999 + 100000)}`,
          message: res.message
        });
        setFullName('');
        setPhoneNumber('');
        setMessage('');
      } else {
        setErrorMsg(res.message);
      }
    } catch (err) {
      setErrorMsg(language === 'am' ? 'መልእክቱን ለመላክ አልተቻለም። እባክዎን በኋላ ይሞክሩ።' : 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={`py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t font-sans transition-colors duration-300 ${
      isDarkMode ? 'border-slate-800' : 'border-[#78350f]/15'
    }`}>
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider ${
          isDarkMode
            ? 'bg-slate-900 border-emerald-500/40 text-emerald-400'
            : 'bg-lime-500/20 border-lime-600/40 text-[#78350f]'
        }`}>
          <MessageSquare className={`w-4 h-4 ${isDarkMode ? 'text-emerald-400' : 'text-lime-600'}`} />
          <span>{language === 'am' ? 'ግንኙነት እና የድጋፍ መስመር' : 'Contact & Official Support'}</span>
        </div>

        <h2 className={`text-3xl sm:text-5xl font-black tracking-tight ${
          isDarkMode ? 'text-white' : 'text-[#3b1a08]'
        }`}>
          {language === 'am' ? 'የድጋፍ ቡድናችንን ያግኙ' : 'Get in Touch with DriveEthio'}
        </h2>

        <p className={`text-base ${isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'}`}>
          {language === 'am'
            ? 'ስለ ኮርሶቻችን፣ ስለ ክፍያ ማረጋገጫ፣ ስለ አድሚን ፍቃድ ወይም ስለ አጠቃቀም ማንኛውም ጥያቄ ካለዎት የድጋፍ ቡድናችንን ያነጋግሩ።'
            : 'Have questions about study modules, payment verification, admin licensing authorization, or technical help? Reach out directly.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Info Cards (Left) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Phone Hotline Card */}
          <div className={`p-5 rounded-2xl border transition-all ${
            isDarkMode ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500/50' : 'bg-white border-[#78350f]/20'
          }`}>
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl border ${
                isDarkMode ? 'bg-emerald-950 text-emerald-400 border-emerald-500/40' : 'bg-lime-500/20 text-[#78350f] border-lime-500/40'
              }`}>
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className={`text-[10px] font-mono font-bold uppercase ${isDarkMode ? 'text-emerald-400' : 'text-lime-700'}`}>
                  Official Support Hotline
                </span>
                <h4 className={`text-lg font-black font-mono ${isDarkMode ? 'text-white' : 'text-[#3b1a08]'}`}>
                  {siteSettings?.phoneNumbers || '0967474727 / +251 967 47 47 27'}
                </h4>
                <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-[#5c280b]'}`}>
                  {language === 'am' ? 'በቴሌብር እና CBE ክፍያዎች ፈጣን ድጋፍ መስመር' : 'Direct line for TeleBirr & CBE payment verification'}
                </p>
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div className={`p-5 rounded-2xl border transition-all ${
            isDarkMode ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500/50' : 'bg-white border-[#78350f]/20'
          }`}>
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl border ${
                isDarkMode ? 'bg-emerald-950 text-emerald-400 border-emerald-500/40' : 'bg-lime-500/20 text-[#78350f] border-lime-500/40'
              }`}>
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className={`text-[10px] font-mono font-bold uppercase ${isDarkMode ? 'text-emerald-400' : 'text-lime-700'}`}>
                  Email Inquiry
                </span>
                <h4 className={`text-base font-bold font-mono ${isDarkMode ? 'text-white' : 'text-[#3b1a08]'}`}>
                  {siteSettings?.supportEmail || 'yohanneskidus777@gmail.com'}
                </h4>
                <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-[#5c280b]'}`}>
                  {language === 'am' ? 'የ24/7 የኢሜይል ድጋፍ አገልግሎት' : '24/7 electronic inquiry & feedback mailbox'}
                </p>
              </div>
            </div>
          </div>

          {/* Location & Telegram Card */}
          <div className={`p-5 rounded-2xl border transition-all ${
            isDarkMode ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500/50' : 'bg-white border-[#78350f]/20'
          }`}>
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl border ${
                isDarkMode ? 'bg-emerald-950 text-emerald-400 border-emerald-500/40' : 'bg-lime-500/20 text-[#78350f] border-lime-500/40'
              }`}>
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className={`text-[10px] font-mono font-bold uppercase ${isDarkMode ? 'text-emerald-400' : 'text-lime-700'}`}>
                  Office & Telegram
                </span>
                <h4 className={`text-base font-bold ${isDarkMode ? 'text-white' : 'text-[#3b1a08]'}`}>
                  {language === 'am' 
                    ? (siteSettings?.officeAddressAm || 'ደሴ፣ ኢትዮጵያ') 
                    : (siteSettings?.officeAddressEn || 'Dessie, Ethiopia')}
                </h4>
                <p className={`text-xs font-mono font-bold ${isDarkMode ? 'text-emerald-400' : 'text-lime-800'}`}>
                  Telegram: {siteSettings?.telegramHandle || '@DriveEthioSupport'}
                </p>
              </div>
            </div>
          </div>

          {/* Working Hours Banner */}
          <div className={`p-4 rounded-xl border text-xs flex items-center justify-between ${
            isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-amber-50 border-amber-200 text-[#451a03]'
          }`}>
            <span className="flex items-center gap-2 font-bold">
              <Clock className="w-4 h-4 text-emerald-500" />
              <span>{language === 'am' ? 'የስራ ሰዓት:' : 'Office Hours:'}</span>
            </span>
            <span className="font-mono text-[11px]">
              {language === 'am' ? 'ከሰኞ - ቅዳሜ (2:30 - 12:00)' : 'Mon - Sat (8:30 AM - 6:00 PM)'}
            </span>
          </div>

        </div>

        {/* Message Form (Right) */}
        <div className="lg:col-span-7">
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-2xl space-y-6 ${
            isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-[#78350f]/20 text-[#3b1a08]'
          }`}>
            
            <div className="border-b border-gray-800/80 pb-4">
              <h3 className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-[#3b1a08]'}`}>
                {language === 'am' ? 'መልእክት ወይም ጥያቄ ይላኩ' : 'Send Us a Direct Message'}
              </h3>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-400' : 'text-[#5c280b]'}`}>
                {language === 'am'
                  ? 'ከስር ያለውን ፎርም በመሙላት ጥያቄዎትን ያስገቡ። የድጋፍ ቡድናችን የቲኬት ቁጥር በመስጠት ይመልስልዎታል።'
                  : 'Fill out the form below to register your support query. You will receive an instant support ticket ID.'}
              </p>
            </div>

            {submittedTicket ? (
              <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-500 text-center space-y-4 animate-scale-up">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <div>
                  <h4 className="text-lg font-black text-white">
                    {language === 'am' ? 'መልእክትዎ በተሳካ ሁኔታ ተልኳል!' : 'Message Submitted Successfully!'}
                  </h4>
                  <p className="text-xs text-emerald-200 mt-1">{submittedTicket.message}</p>
                </div>

                <div className="p-3 rounded-xl bg-black/80 border border-emerald-800 text-xs font-mono font-bold text-amber-300 inline-block">
                  Support Ticket Ref: <span className="text-white uppercase">{submittedTicket.id}</span>
                </div>

                <div>
                  <button
                    onClick={() => setSubmittedTicket(null)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all"
                  >
                    {language === 'am' ? 'ሌላ መልእክት ላክ' : 'Send Another Message'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                      {language === 'am' ? 'ሙሉ ስም (Full Name) *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="አበበ በቀለ"
                      className={`w-full p-3 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 ${
                        isDarkMode
                          ? 'bg-black/80 border-slate-800 text-white focus:ring-emerald-500'
                          : 'bg-stone-50 border-stone-300 text-stone-900 focus:ring-lime-600'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                      {language === 'am' ? 'ስልክ ቁጥር (Phone Number) *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="0911234567"
                      className={`w-full p-3 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 ${
                        isDarkMode
                          ? 'bg-black/80 border-slate-800 text-white focus:ring-emerald-500'
                          : 'bg-stone-50 border-stone-300 text-stone-900 focus:ring-lime-600'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                    {language === 'am' ? 'የጥያቄው አይነት (Inquiry Subject)' : 'Inquiry Subject'}
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 ${
                      isDarkMode
                        ? 'bg-black/80 border-slate-800 text-white focus:ring-emerald-500'
                        : 'bg-stone-50 border-stone-300 text-stone-900 focus:ring-lime-600'
                    }`}
                  >
                    <option value="Payment Verification">{language === 'am' ? 'የክፍያ ማረጋገጫ (Payment Verification)' : 'Payment Verification'}</option>
                    <option value="Admin Authorization">{language === 'am' ? 'የአድሚን ፈተና ፍቃድ (Admin Authorization)' : 'Admin Authorization'}</option>
                    <option value="Course Question">{language === 'am' ? 'የኮርስና የትምህርት ጥያቄ (Course Question)' : 'Course Question'}</option>
                    <option value="Technical Issue">{language === 'am' ? 'የሲስተም ድጋፍ (Technical Issue)' : 'Technical Issue'}</option>
                    <option value="General">{language === 'am' ? 'ሌሎች ጥያቄዎች (General)' : 'General'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                    {language === 'am' ? 'መልእክት (Your Message) *' : 'Your Message *'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={language === 'am' ? 'እባክዎን ጥያቄዎትን ወይም አስተያየትዎን እዚህ ያስገቡ...' : 'Type your detailed inquiry or question here...'}
                    className={`w-full p-3 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 ${
                      isDarkMode
                        ? 'bg-black/80 border-slate-800 text-white focus:ring-emerald-500'
                        : 'bg-stone-50 border-stone-300 text-stone-900 focus:ring-lime-600'
                    }`}
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-950/80 border border-red-500 text-xs text-red-200 font-bold">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2 ${
                    isDarkMode
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/50'
                      : 'bg-[#78350f] hover:bg-[#5c280b] text-white shadow-amber-950/20'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'በመላክ ላይ...' : (language === 'am' ? 'መልእክት ላክ (Submit Inquiry)' : 'Submit Inquiry')}</span>
                </button>

              </form>
            )}

          </div>
        </div>

      </div>

    </section>
  );
};
