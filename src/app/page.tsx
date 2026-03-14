
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  GraduationCap, 
  Search, 
  Info, 
  Loader2,
  ShieldCheck,
  Globe,
  CheckCircle2,
  Mail,
  MessageSquare,
  CreditCard,
  Smartphone,
  ChevronRight,
  Lock,
  Camera,
  Upload,
  Check,
  Copy,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { generateTrackingId } from '@/lib/id-generator';
import { useToast } from '@/hooks/use-toast';

const PAYMENT_METHODS = {
  bkash: { label: 'bKash', color: 'bg-[#E2136E]', number: '01XXXXXXXXX' },
  nagad: { label: 'Nagad', color: 'bg-[#F15A22]', number: '01XXXXXXXXX' },
  rocket: { label: 'Rocket', color: 'bg-[#8C3494]', number: '01XXXXXXXXX' }
};

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [trackingIdInput, setTrackingIdInput] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'bkash' | 'nagad' | 'rocket' | null>(null);
  const [tnxId, setTnxId] = useState('');
  const [hasFile, setHasFile] = useState(false);
  
  const { auth } = useAuth();
  const { firestore } = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 12, mins: 45, secs: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, mins, secs } = prev;
        if (secs > 0) secs--;
        else if (mins > 0) { mins--; secs = 59; }
        else if (hours > 0) { hours--; mins = 59; secs = 59; }
        return { hours, mins, secs };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    district: '',
    email: ''
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.district) {
      toast({
        variant: "destructive",
        title: "তথ্য অসম্পূর্ণ",
        description: "দয়া করে ফরমের সকল তথ্য পূরণ করুন।"
      });
      return;
    }
    setShowPaymentModal(true);
  };

  const handleFinalPaymentAndRegister = async () => {
    if (!auth || !firestore || !selectedMethod) return;
    
    if (!tnxId) {
      toast({
        variant: "destructive",
        title: "Transaction ID প্রয়োজন",
        description: "দয়া করে আপনার পেমেন্টের Transaction ID প্রদান করুন।"
      });
      return;
    }

    setLoading(true);
    try {
      const dummyEmail = `${formData.phone}@vision2030.org`;
      const dummyPassword = `Pass${formData.phone}`;

      const userCredential = await createUserWithEmailAndPassword(auth, dummyEmail, dummyPassword);
      const user = userCredential.user;
      const trackingId = generateTrackingId();

      const userProfile = {
        fullName: formData.fullName,
        phone: formData.phone,
        district: formData.district,
        email: dummyEmail,
        paymentStatus: 'success',
        paymentMethod: selectedMethod,
        transactionId: tnxId,
        trackingId: trackingId,
        registrationDate: serverTimestamp(),
      };

      await setDoc(doc(firestore, 'users', user.uid), userProfile);

      toast({
        title: "নিবন্ধন ও পেমেন্ট সফল!",
        description: "আপনার পেমেন্ট রিসিট জেনারেট করা হয়েছে।",
      });

      setShowPaymentModal(false);
      router.push(`/dashboard/payment-success?id=${trackingId}`);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "প্রক্রিয়াটি ব্যর্থ হয়েছে",
        description: error.message || "একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCheckStatus = async () => {
    if (!trackingIdInput || !firestore) return;
    setCheckingStatus(true);
    setTimeout(() => {
      toast({
        title: "Status Check",
        description: `Tracking ID ${trackingIdInput} is currently under verification.`,
      });
      setCheckingStatus(false);
    }, 1000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Number copied to clipboard.",
    });
  };

  return (
    <div className="bg-gray-50 text-gray-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm py-3 md:py-4 px-4 md:px-6 flex justify-between items-center sticky top-0 z-50">
        <div className="text-xl md:text-2xl font-bold text-blue-900 flex items-center gap-2">
          <GraduationCap className="text-blue-600 w-6 h-6 md:w-8 md:h-8" /> Vision-2030
        </div>
        <div className="hidden lg:block text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase">
            Managed by GIEI, United Kingdom
        </div>
        <Link href="#apply">
          <Button className="bg-blue-600 text-white px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-bold hover:bg-blue-700 transition shadow-md border-none">
            আবেদন করুন
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="gradient-bg text-white py-16 md:py-24 px-4 md:px-6 text-center relative">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 px-4 py-1 rounded-full text-blue-200 text-[10px] md:text-xs font-bold mb-6 border border-blue-400/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            GLOBAL SCHOLARSHIP LIVE
          </div>
          <h1 className="text-3xl md:text-6xl font-extrabold mb-6 leading-tight">আপনার মেধা, আমাদের ল্যাপটপ</h1>
          <p className="text-base md:text-lg opacity-80 mb-10 max-w-2xl mx-auto px-2">
            বিশ্বখ্যাত <b>Global IT Excellence Initiative (GIEI)</b> এর সহযোগিতায় বাংলাদেশের মেধাবীদের জন্য আন্তর্জাতিক প্রযুক্তিতে যুক্ত হওয়ার সেরা সুযোগ।
          </p>
          
          <div className="flex justify-center gap-2 md:gap-6 mb-12">
            <div className="glass p-3 md:p-4 rounded-2xl w-20 md:w-24">
              <span className="block text-2xl md:text-3xl font-bold">{timeLeft.hours}</span>
              <span className="text-[8px] md:text-[10px] uppercase opacity-60">Hours</span>
            </div>
            <div className="glass p-3 md:p-4 rounded-2xl w-20 md:w-24">
              <span className="block text-2xl md:text-3xl font-bold">{timeLeft.mins}</span>
              <span className="text-[8px] md:text-[10px] uppercase opacity-60">Mins</span>
            </div>
            <div className="glass p-3 md:p-4 rounded-2xl w-20 md:w-24">
              <span className="block text-2xl md:text-3xl font-bold">{timeLeft.secs}</span>
              <span className="text-[8px] md:text-[10px] uppercase opacity-60">Secs</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 px-6 md:px-0">
            <Link href="#apply" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-yellow-400 text-blue-950 px-10 py-6 rounded-xl font-bold text-lg shadow-xl hover:bg-yellow-300 transition transform hover:scale-105 border-none h-auto">
                রেজিস্ট্রেশন করুন
              </Button>
            </Link>
            <Link href="#about" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white px-10 py-6 rounded-xl font-bold text-lg border border-white/20 transition h-auto">
                বিস্তারিত জানুন
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-20 px-4 md:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-950">সেরা প্রযুক্তির সমাহার</h2>
          <p className="text-gray-500 mt-2 text-sm md:text-base">মেধাবী বিজয়ীদের জন্য বরাদ্দকৃত ব্র্যান্ড নিউ ল্যাপটপসমূহ</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {[
            { tag: "Professional Series", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500" },
            { tag: "Creative Series", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500" },
            { tag: "Enterprise Laptop", img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=500" },
            { tag: "Student Pack", img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=500" }
          ].map((item, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl md:rounded-2xl border shadow-sm h-40 md:h-48">
              <Image 
                src={item.img} 
                alt={item.tag} 
                fill 
                className="object-cover group-hover:scale-110 transition duration-500" 
                data-ai-hint="laptop computer"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] md:text-xs font-bold">
                {item.tag}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Apply Section */}
      <section id="apply" className="py-16 md:py-20 bg-gray-100 px-4 md:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
          
          <div className="bg-white p-6 md:p-12 rounded-[1.5rem] md:rounded-[2rem] shadow-2xl border border-gray-100">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-blue-900">আবেদন ফরম</h2>
            <p className="text-gray-400 text-xs md:text-sm mb-8">সঠিক তথ্য দিয়ে ফরমটি পূরণ করুন</p>
            <form onSubmit={handleFormSubmit} className="space-y-4 md:space-y-6">
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-2">আপনার পূর্ণ নাম</label>
                <Input 
                  required
                  placeholder="উদা: আব্দুল করিম" 
                  className="w-full px-4 md:px-5 py-5 md:py-6 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-2">মোবাইল নম্বর</label>
                <Input 
                  required
                  type="tel" 
                  placeholder="০১৭XXXXXXXX" 
                  className="w-full px-4 md:px-5 py-5 md:py-6 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-2">বিভাগ</label>
                <Select onValueChange={(val) => setFormData({...formData, district: val})}>
                  <SelectTrigger className="w-full px-4 md:px-5 py-5 md:py-6 rounded-xl border border-gray-200 bg-gray-50 h-auto">
                    <SelectValue placeholder="আপনার বিভাগ নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ঢাকা">ঢাকা</SelectItem>
                    <SelectItem value="চট্টগ্রাম">চট্টগ্রাম</SelectItem>
                    <SelectItem value="রাজশাহী">রাজশাহী</SelectItem>
                    <SelectItem value="খুলনা">খুলনা</SelectItem>
                    <SelectItem value="বরিশাল">বরিশাল</SelectItem>
                    <SelectItem value="সিলেট">সিলেট</SelectItem>
                    <SelectItem value="রংপুর">রংপুর</SelectItem>
                    <SelectItem value="ময়মনসিংহ">ময়মনসিংহ</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-xl border border-blue-100">
                <Info className="text-blue-600 w-5 h-5 shrink-0" />
                <p className="text-[10px] md:text-[11px] text-gray-600 leading-tight">পেমেন্ট সফল হওয়ার সাথে সাথে আপনি একটি অফিসিয়াল ট্র্যাকিং আইডি এবং কনফার্মেশন SMS পাবেন।</p>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-blue-700 text-white py-6 md:py-8 rounded-xl font-bold text-base md:text-lg hover:bg-blue-800 shadow-lg shadow-blue-200 transition transform hover:-translate-y-1 h-auto border-none"
              >
                পেমেন্ট করুন ও আবেদন নিশ্চিত করুন
              </Button>
            </form>
          </div>

          <div className="space-y-6 md:space-y-8">
            <div className="bg-blue-900 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] text-white shadow-xl">
              <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
                <Search className="w-5 h-5 md:w-6 md:h-6" /> আবেদনের স্ট্যাটাস চেক করুন
              </h3>
              <p className="text-blue-200 text-xs md:text-sm mb-6">আপনার ট্র্যাকিং আইডি ব্যবহার করে আবেদনের বর্তমান অবস্থা জানুন।</p>
              <div className="flex gap-2">
                <Input 
                  placeholder="GIEI-XXXXXX" 
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-5 md:py-6 outline-none focus:bg-white/20 transition placeholder:text-white/40 text-white h-auto"
                  value={trackingIdInput}
                  onChange={(e) => setTrackingIdInput(e.target.value)}
                />
                <Button 
                  onClick={handleCheckStatus}
                  disabled={checkingStatus}
                  className="bg-yellow-400 text-blue-900 px-4 md:px-6 py-5 md:py-6 rounded-xl font-bold hover:bg-yellow-300 border-none h-auto"
                >
                  {checkingStatus ? <Loader2 className="animate-spin w-4 h-4 md:w-5 md:h-5" /> : "চেক"}
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-blue-950 mb-4 px-2">সাধারণ প্রশ্নাবলী</h3>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-blue-900 text-sm">এটি কি সত্যিই আন্তর্জাতিক প্রজেক্ট?</h4>
                <p className="text-[11px] md:text-xs text-gray-500 mt-2">হ্যাঁ, এটি সরাসরি লন্ডন ভিত্তিক Global IT Excellence Initiative (GIEI) এর তত্ত্বাবধানে পরিচালিত একটি ডিজিটাল স্কলারশিপ প্রোগ্রাম।</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-blue-900 text-sm">পেমেন্ট করার পর কি কোনো প্রমাণ পাবো?</h4>
                <p className="text-[11px] md:text-xs text-gray-500 mt-2">অবশ্যই। পেমেন্ট করার সাথে সাথে আপনার মোবাইলে একটি অফিসিয়াল ট্র্যাকিং আইডি পাঠানো হবে।</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Modal Interface */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="sm:max-w-[420px] p-0 overflow-hidden border-none rounded-3xl shadow-2xl">
          <div className="bg-blue-700 p-6 text-white text-center relative">
            <div className="absolute top-2 right-2 opacity-10">
              <ShieldCheck className="w-16 h-16" />
            </div>
            <DialogTitle className="text-xl font-bold mb-1">নিরাপদ পেমেন্ট গেটওয়ে</DialogTitle>
            <DialogDescription className="text-blue-100 text-xs">
              Vision-2030 স্কলারশিপ ফি: <span className="font-bold text-white">৳ ৫০০.০০</span>
            </DialogDescription>
          </div>

          <div className="p-6 space-y-5">
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">পেমেন্ট মেথড নির্বাচন করুন</p>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(PAYMENT_METHODS).map(([id, method]) => (
                  <button
                    key={id}
                    onClick={() => setSelectedMethod(id as any)}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${
                      selectedMethod === id 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-[10px] mb-2 ${method.color}`}>
                      {method.label[0]}
                    </div>
                    <span className="text-[10px] font-bold">{method.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {selectedMethod && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                {/* Sent Money Instructions */}
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-blue-900">
                    <Smartphone className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-widest">কিভাবে পেমেন্ট করবেন (Sent Money)</h4>
                  </div>
                  <ol className="text-[11px] text-blue-800 space-y-1.5 list-decimal list-inside font-medium">
                    <li>আপনার {PAYMENT_METHODS[selectedMethod].label} অ্যাপে যান অথবা ডায়াল করুন।</li>
                    <li><b>'Send Money'</b> অপশনটি বেছে নিন।</li>
                    <li>নিচের নম্বরে <b>৳ ৫০০.০০</b> টাকা পাঠান:</li>
                  </ol>
                  <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-blue-200 mt-2">
                    <span className="text-lg font-black text-blue-900">{PAYMENT_METHODS[selectedMethod].number}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => copyToClipboard(PAYMENT_METHODS[selectedMethod].number)}
                      className="h-8 w-8 text-blue-600 hover:bg-blue-50"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-[9px] text-blue-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> রেফারেন্সে আপনার ফোন নম্বর ব্যবহার করুন।
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Transaction ID (TnxID)</label>
                  <Input 
                    placeholder="TRX12345678" 
                    className="h-11 rounded-xl border-gray-200"
                    value={tnxId}
                    onChange={(e) => setTnxId(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Payment Proof (Screenshot)</label>
                  <button 
                    type="button"
                    onClick={() => setHasFile(!hasFile)}
                    className={`w-full h-24 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors ${
                      hasFile ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-blue-200 bg-gray-50'
                    }`}
                  >
                    {hasFile ? (
                      <>
                        <Check className="w-6 h-6 text-green-600" />
                        <span className="text-[10px] font-bold text-green-700">ফাইল আপলোড হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-6 h-6 text-gray-400" />
                        <span className="text-[10px] font-bold text-gray-500">ক্লিক করে স্ক্রিনশট আপলোড করুন</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="pt-2">
              <Button 
                disabled={!selectedMethod || !tnxId || loading}
                onClick={handleFinalPaymentAndRegister}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white h-12 rounded-xl font-bold shadow-lg shadow-blue-200"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                )}
                পেমেন্ট নিশ্চিত করুন
              </Button>
              <p className="text-[8px] text-center text-muted-foreground mt-4 uppercase tracking-[0.2em] font-bold">
                🔒 Secured by GIEI Audit System, London
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-16 md:pt-20 pb-10 px-4 md:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 border-b border-slate-900 pb-12 md:pb-16">
          <div className="text-center md:text-left">
            <h4 className="text-xl md:text-2xl font-bold mb-6 flex items-center justify-center md:justify-start gap-2">
              <GraduationCap className="text-blue-500" /> Vision-2030
            </h4>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-sm mx-auto md:mx-0">মেধাবী শিক্ষার্থীদের স্বপ্নপূরণে আমরা বদ্ধপরিকর। উন্নত প্রযুক্তির মাধ্যমে আমরা গড়বো আগামীর স্মার্ট বাংলাদেশ।</p>
          </div>
          <div className="text-center md:text-left">
            <h4 className="font-bold mb-6 text-blue-400 uppercase tracking-widest text-[10px] md:text-xs">International HQ</h4>
            <div className="text-xs md:text-sm text-slate-400 leading-loose">
              <p className="font-bold text-white mb-2">Global IT Excellence Initiative (GIEI)</p>
              71-75 Shelton Street, Covent Garden,<br />
              London, WC2H 9JQ, United Kingdom.<br />
              <Link href="mailto:support@giei-global.org" className="block mt-4 font-bold text-white italic underline">support@giei-global.org</Link>
            </div>
          </div>
          <div className="text-center md:text-left">
            <h4 className="font-bold mb-6 text-blue-400 uppercase tracking-widest text-[10px] md:text-xs">Security & Trust</h4>
            <div className="flex justify-center md:justify-start gap-4 opacity-50 mb-6">
              <ShieldCheck className="w-8 h-8" />
              <Globe className="w-8 h-8" />
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <ul className="text-[10px] md:text-[11px] text-slate-500 flex justify-center md:justify-start gap-4">
              <li><Link href="#" className="hover:text-white">Privacy</Link></li>
              <li><Link href="#" className="hover:text-white">Terms</Link></li>
              <li><Link href="#" className="hover:text-white">Refund</Link></li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-10 text-[9px] md:text-[10px] text-slate-600 font-bold tracking-widest uppercase px-4">
          &copy; ২০২৬ VISION-2030 | MANAGED BY GLOBAL IT EXCELLENCE INITIATIVE (GIEI), UK
        </div>
      </footer>

      {/* Floating Chat */}
      <Link 
        href="#" 
        className="fixed bottom-6 right-6 bg-blue-600 text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-2xl hover:bg-blue-700 transition z-50 transform hover:scale-110"
      >
        <MessageSquare className="w-6 h-6 md:w-8 md:h-8" />
      </Link>
    </div>
  );
}
