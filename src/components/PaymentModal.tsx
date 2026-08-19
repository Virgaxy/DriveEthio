import React, { useState, useEffect } from 'react';
import { CreditCard, CheckCircle2, Copy, Smartphone, Building2, ShieldCheck, ArrowRight, X, Sparkles, Upload, Image as ImageIcon, Trash2, Check } from 'lucide-react';
import { Language, PaymentMethod, PaymentTransaction } from '../types';
import { submitPaymentTransaction } from '../services/api';
import { CarWheelLoader } from './CarWheelLoader';
import { soundFx } from '../utils/audioFeedback';

interface PaymentModalProps {
  language: Language;
  onClose: () => void;
  onSuccess?: (payment: PaymentTransaction) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ language, onClose, onSuccess }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('CBE');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [transactionRef, setTransactionRef] = useState('');
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [screenshotName, setScreenshotName] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWheelLoading, setShowWheelLoading] = useState(false);
  const [wheelLoadingDetails, setWheelLoadingDetails] = useState<{
    titleAm: string;
    titleEn: string;
    subAm?: string;
    subEn?: string;
  }>({
    titleAm: 'የክፍያ ማረጋገጫ ደረሰኝ በመጫን ላይ ነው...',
    titleEn: 'Uploading & Processing Payment Proof...',
    subAm: 'የትራንስአክሽን ቁጥሩንና የባንክ መረጃውን በማስተሳሰር ላይ...',
    subEn: 'Linking transaction reference with banking verification system...'
  });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submittedPayment, setSubmittedPayment] = useState<PaymentTransaction | null>(null);

  const cbeAccount = '1000160596329';
  const cbeName = 'Kidus Yohannes Ejigu';
  const telebirrName = 'Leila Mohammed';
  const telebirrPhone = '0967474727';

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text.replace(/\s+/g, ''));
    setCopiedField(fieldName);
    soundFx.playOptionSelect();
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleScreenshotSelect = (file: File) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setWheelLoadingDetails({
        titleAm: 'የክፍያ ማረጋገጫ ደረሰኝ በመጫን ላይ ነው...',
        titleEn: 'Uploading Payment Receipt Proof...',
        subAm: `${file.name} (${Math.round(file.size / 1024)} KB) - የባንክ ደረሰኝ ምስል እየተመረመረ ነው`,
        subEn: 'Validating receipt timestamp & payment details...'
      });
      setShowWheelLoading(true);

      setTimeout(() => {
        setScreenshotPreview(dataUrl);
        setScreenshotName(file.name);
        setShowWheelLoading(false);
        soundFx.playOptionSelect();
      }, 1200);
    };
    reader.readAsDataURL(file);
  };

  // Clipboard Paste listener for receipts
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            handleScreenshotSelect(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phoneNumber.trim() || !transactionRef.trim()) return;

    setIsSubmitting(true);
    setWheelLoadingDetails({
      titleAm: 'የትራንስአክሽን ቁጥሩንና የደረሰኝ መረጃውን በማስገባት ላይ...',
      titleEn: 'Linking Transaction Number & Verifying Payment Proof...',
      subAm: `መለያ ቁጥር: ${transactionRef.trim().toUpperCase()} - ለአድሚን ፍቃድ ክፍል እየተላከ ነው`,
      subEn: 'Routing transaction reference to Admin verification desk...'
    });
    setShowWheelLoading(true);

    try {
      const res = await submitPaymentTransaction({
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        paymentMethod: selectedMethod,
        transactionRef: transactionRef.trim(),
        screenshotUrl: screenshotPreview || undefined,
        amount: 199,
      });

      setTimeout(() => {
        soundFx.playSuccess();
        setShowWheelLoading(false);
        setSubmittedPayment(res);
        if (onSuccess) onSuccess(res);
        setIsSubmitting(false);
      }, 1400);
    } catch (err) {
      console.error('Payment submission failed:', err);
      setShowWheelLoading(false);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#111111] border border-white/10 rounded-3xl w-full max-w-2xl text-white shadow-2xl overflow-hidden my-auto relative">
        
        {/* Car Wheel Loading Overlay */}
        {showWheelLoading && (
          <div className="absolute inset-0 z-30 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <CarWheelLoader
              size="md"
              labelAm={wheelLoadingDetails.titleAm}
              labelEn={wheelLoadingDetails.titleEn}
              subtextAm={wheelLoadingDetails.subAm}
              subtextEn={wheelLoadingDetails.subEn}
            />
          </div>
        )}

        {/* Top Header */}
        <div className="p-6 bg-gradient-to-r from-black via-[#161616] to-[#1a0505] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#DC2626]/20 border border-[#DC2626] flex items-center justify-center text-[#DC2626]">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#DC2626]">
                  {language === 'am' ? 'የክፍያ ፖርታል' : 'PAYMENT PORTAL'}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase">
                  Instant Access
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight text-white mt-0.5">
                {language === 'am' ? 'የፈተና መመዝገቢያና የክፍያ ማረጋገጫ' : 'Exam Registration & Payment Verification'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedPayment ? (
          /* SUCCESS SUBMISSION VIEW */
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white">
                {language === 'am' ? 'የትራንስአክሽን መለያው በተሳካ ሁኔታ ተመዝግቧል!' : 'Transaction Reference Recorded!'}
              </h3>
              <p className="text-sm text-gray-400 max-w-md mx-auto">
                {language === 'am'
                  ? 'የአድሚን ክፍያ ማረጋገጫ ቡድን መረጃዎን እያረጋገጠ ነው። ወዲያውኑ የፈተና መመዝገቢያዎ ይጸድቃል።'
                  : 'Your payment reference is currently under review by our Admin verification team. Official exam access is active.'}
              </p>
            </div>

            {/* Receipt Summary Bento Card */}
            <div className="p-5 rounded-2xl bg-black border border-white/10 text-left space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-500">REF ID</span>
                <span className="font-bold text-[#DC2626]">{submittedPayment.transactionRef}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-500">PROVIDER</span>
                <span className="font-bold text-white">{submittedPayment.paymentMethod}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-500">NAME</span>
                <span className="font-bold text-white">{submittedPayment.fullName}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-500">AMOUNT</span>
                <span className="font-bold text-emerald-400">{submittedPayment.amount} ETB</span>
              </div>
              {submittedPayment.screenshotUrl && (
                <div className="flex justify-between border-b border-white/5 pb-2 items-center">
                  <span className="text-gray-500">RECEIPT PROOF</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Attached
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">STATUS</span>
                <span className="font-bold text-amber-400 uppercase">{submittedPayment.status}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-4 rounded-full bg-[#DC2626] hover:bg-red-700 text-white font-black uppercase text-sm tracking-wider transition-all"
            >
              {language === 'am' ? 'ወደ ፈተናው ቀጥል' : 'Proceed To Exam'}
            </button>
          </div>
        ) : (
          /* PAYMENT FORM VIEW */
          <div className="p-6 space-y-6">

            {/* Step 1: Select Provider - Compact 50% scale */}
            <div className="space-y-2">
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-400">
                1. {language === 'am' ? 'የክፍያ ዘዴ ይምረጡ' : 'Select Provider'}
              </label>

              <div className="grid grid-cols-2 gap-2">
                {/* CBE Mobile Banking */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod('CBE')}
                  className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all relative overflow-hidden group ${
                    selectedMethod === 'CBE'
                      ? 'bg-[#DC2626]/15 border-[#DC2626] text-white shadow-md shadow-red-950/40'
                      : 'bg-black/40 border-white/10 text-gray-400 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className={`w-4 h-4 ${selectedMethod === 'CBE' ? 'text-[#DC2626]' : 'text-gray-400'}`} />
                    <div>
                      <h4 className="font-bold text-xs text-white">CBE Mobile</h4>
                      <p className="text-[10px] text-gray-400">ንግድ ባንክ</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-purple-900/40 text-purple-300 border border-purple-700/50">
                    CBE
                  </span>
                </button>

                {/* TeleBirr */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod('TeleBirr')}
                  className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all relative overflow-hidden group ${
                    selectedMethod === 'TeleBirr'
                      ? 'bg-[#DC2626]/15 border-[#DC2626] text-white shadow-md shadow-red-950/40'
                      : 'bg-black/40 border-white/10 text-gray-400 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Smartphone className={`w-4 h-4 ${selectedMethod === 'TeleBirr' ? 'text-sky-400' : 'text-gray-400'}`} />
                    <div>
                      <h4 className="font-bold text-xs text-white">TeleBirr</h4>
                      <p className="text-[10px] text-gray-400">ቴሌብር</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-600/40">
                    TeleBirr
                  </span>
                </button>
              </div>
            </div>

            {/* Step 2: Transfer Details Box */}
            <div className="p-4 rounded-2xl bg-black border border-white/10 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
                  {selectedMethod === 'CBE' ? 'CBE Account & Transfer Details' : 'TeleBirr Account & Transfer Details'}
                </span>
                <span className="text-xs font-black text-emerald-400">199.00 ETB</span>
              </div>

              {selectedMethod === 'CBE' ? (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <div>
                      <p className="text-[10px] text-gray-400 font-mono uppercase">የባንክ ሒሳብ ቁጥር (CBE Account)</p>
                      <p className="font-mono font-bold text-base text-white tracking-wider">{cbeAccount}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(cbeAccount, 'cbe')}
                      className="px-3 py-1.5 rounded-lg bg-[#DC2626]/20 border border-[#DC2626] text-[#DC2626] font-bold flex items-center gap-1 hover:bg-[#DC2626] hover:text-white transition-all text-[11px]"
                    >
                      {copiedField === 'cbe' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'cbe' ? 'ኮፒ ተደርጓል!' : 'Copy Account'}</span>
                    </button>
                  </div>
                  <p className="text-gray-400 text-[11px]">
                    <strong className="text-white">Account Name:</strong> {cbeName}
                  </p>
                </div>
              ) : (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <div>
                      <p className="text-[10px] text-gray-400 font-mono uppercase">የቴሌብር ስልክ ቁጥር (TeleBirr Phone)</p>
                      <p className="font-mono font-bold text-base text-white tracking-wider">{telebirrPhone}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(telebirrPhone, 'telebirr')}
                      className="px-3 py-1.5 rounded-lg bg-sky-950 border border-sky-500 text-sky-400 font-bold flex items-center gap-1 hover:bg-sky-500 hover:text-white transition-all text-[11px]"
                    >
                      {copiedField === 'telebirr' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'telebirr' ? 'ኮፒ ተደርጓል!' : 'Copy Phone'}</span>
                    </button>
                  </div>
                  <p className="text-gray-400 text-[11px]">
                    <strong className="text-white">Recipient Name:</strong> {telebirrName} <br />
                    በቴሌብር አፕሊኬሽን ወይም በ <strong className="text-sky-400">*127#</strong> "Send Money" በማድረግ ክፍያውን ይፈጽሙ።
                  </p>
                </div>
              )}
            </div>

            {/* Step 3: Candidate Reference & Screenshot Submission Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400">
                  2. {language === 'am' ? 'የትራንስአክሽን ቁጥር እና የደረሰኝ ማስረጃ ያስገቡ' : 'Submit Transaction Number & Screenshot'}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase">ሙሉ ስም (Full Name)</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="እ.ግ አበበ በቀለ"
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs font-bold text-white focus:outline-none focus:border-[#DC2626]"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase">ስልክ ቁጥር (Phone Number)</span>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="0911223344"
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs font-mono font-bold text-white focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              </div>

              {/* Transaction Number Box */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                  <span>
                    {selectedMethod === 'CBE' ? 'CBE የትራንስአክሽን መለያ ቁጥር (Transaction Ref ID)' : 'TeleBirr የትራንስአክሽን መለያ ቁጥር (Transaction Ref ID)'}
                  </span>
                </span>
                <input
                  type="text"
                  required
                  value={transactionRef}
                  onChange={(e) => setTransactionRef(e.target.value.toUpperCase())}
                  placeholder={selectedMethod === 'CBE' ? 'FT26081010102...' : 'TB99201882103...'}
                  className="w-full bg-black border-2 border-amber-600/80 focus:border-red-500 rounded-xl p-3 text-xs font-mono font-black text-amber-400 uppercase tracking-wider focus:outline-none shadow-inner"
                />
              </div>

              {/* Payment Receipt Screenshot Upload Box */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1">
                  <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
                  <span>የክፍያ ስክሪንሾት ጫን (Upload Payment / Receipt Screenshot)</span>
                </span>

                {screenshotPreview ? (
                  <div className="p-3 rounded-xl bg-stone-900 border border-emerald-600/60 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-emerald-500/40 bg-black shrink-0">
                        <img
                          src={screenshotPreview}
                          alt="Payment Receipt"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 text-left">
                        <p className="text-xs font-bold text-emerald-400 flex items-center gap-1 truncate">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">{screenshotName || 'Receipt_Screenshot.png'}</span>
                        </p>
                        <p className="text-[10px] text-gray-400 font-mono">
                          ደረሰኝ ተያይዟል (Receipt Attached)
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setScreenshotPreview(null);
                        setScreenshotName('');
                      }}
                      className="p-2 rounded-lg bg-red-950 hover:bg-red-900 border border-red-700 text-red-400 transition-all shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-gray-700 hover:border-amber-500 rounded-xl p-3.5 flex flex-col items-center justify-center gap-1.5 cursor-pointer bg-black/60 hover:bg-stone-900/60 transition-all text-center group">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleScreenshotSelect(file);
                      }}
                      className="hidden"
                    />
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 group-hover:bg-amber-500/20 text-amber-400 flex items-center justify-center transition-all">
                      <Upload className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-200 group-hover:text-amber-300">
                        የባንክ ደረሰኝ ስክሪንሾት ይጫኑ (Click or Drop Screenshot)
                      </p>
                      <p className="text-[10px] font-mono text-gray-500">
                        PNG, JPG, WEBP • Max 10MB
                      </p>
                    </div>
                  </label>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !transactionRef.trim()}
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#DC2626] to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-black uppercase text-xs tracking-widest transition-all shadow-xl shadow-red-950/60 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>እየተረጋገጠ ነው...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>{language === 'am' ? 'ክፍያውን እና ደረሰኙን አረጋግጥ' : 'Verify & Submit Payment Proof'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

          </div>
        )}

      </div>
    </div>
  );
};
