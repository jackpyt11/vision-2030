
"use client";

import { CheckCircle2, Calendar, BookOpen } from 'lucide-react';

export function Eligibility() {
  return (
    <section id="eligibility" className="section-padding">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl mb-8 font-headline">যোগ্যতা ও নিয়মাবলী</h2>
          <div className="space-y-6">
            <div className="flex gap-4 p-6 glass-panel rounded-2xl">
              <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">কারা আবেদন করতে পারবে?</h4>
                <p className="text-muted-foreground">বর্তমানে অধ্যয়নরত সকল স্তরের শিক্ষার্থী এবং ফ্রিল্যান্সিং করতে ইচ্ছুক তরুণ-তরুণীরা আবেদন করতে পারবেন।</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 glass-panel rounded-2xl">
              <div className="shrink-0 w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">আবেদনের শেষ তারিখ</h4>
                <p className="text-muted-foreground">৩১ ডিসেম্বর, ২০২৪। তবে আসন সংখ্যা সীমিত হওয়ায় দ্রুত আবেদন সম্পন্ন করার পরামর্শ দেওয়া হচ্ছে।</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 glass-panel rounded-2xl">
              <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">কুইজের সিলেবাস</h4>
                <p className="text-muted-foreground">সাধারণ জ্ঞান, আইসিটি এবং বেসিক কম্পিউটার চালনা সম্পর্কিত ৫০টি মাল্টিপল চয়েস প্রশ্ন থাকবে।</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl rounded-full"></div>
          <div className="relative glass-panel p-8 rounded-3xl border-white/5 overflow-hidden">
            <h3 className="text-2xl font-bold mb-6 font-headline">বিশেষ নির্দেশিকা</h3>
            <ul className="space-y-4">
              {[
                "আবেদন ফি অ-ফেরতযোগ্য (সার্ভার মেইনটেইন ও কুইজ ম্যানেজমেন্টের জন্য)।",
                "কুইজে অংশ নিতে হাই-স্পিড ইন্টারনেট কানেকশন নিশ্চিত করুন।",
                "একবার কুইজ শুরু করলে নির্ধারিত সময়ের আগে শেষ করা যাবে না।",
                "ভুল তথ্য প্রদান করলে আবেদন বাতিল বলে গণ্য হবে।",
                "ফলাফল প্রকাশের ৭ কার্যদিবসের মধ্যে ল্যাপটপ পাঠানো হবে।"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
