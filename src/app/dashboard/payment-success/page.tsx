
"use client";

import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Download, Printer, Cpu, Globe, Mail, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import Link from 'next/link';

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const trackingId = searchParams.get('id') || "#GIEI-2026-PENDING";
  const currentDate = new Date().toLocaleDateString('en-GB');

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6">
      <Navbar />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-secondary" />
          </div>
          <h1 className="text-4xl font-headline font-bold mb-4">পেমেন্ট সফল হয়েছে!</h1>
          <p className="text-muted-foreground text-lg">আপনার মেধা যাচাই আবেদনের জন্য ডিজিটাল রিসিট জেনারেট করা হয়েছে।</p>
        </div>

        {/* Digital Receipt Card */}
        <Card className="glass-panel border-none overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Cpu className="w-48 h-48 text-primary" />
          </div>

          <CardHeader className="border-b border-white/5 pb-8 p-8 md:p-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Cpu className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-headline tracking-tight">Vision-2030</h2>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Digital Scholarship Initiative</p>
                </div>
              </div>
              <div className="text-right md:text-right">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[10px] font-bold mb-2">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Verified Transaction</span>
                </div>
                <p className="text-sm font-bold text-primary">ID: {trackingId}</p>
                <p className="text-xs text-muted-foreground">Date: {currentDate}</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Global Headquarters</h4>
                <div className="space-y-2 text-sm">
                  <p className="font-bold">Global IT Excellence Initiative (GIEI)</p>
                  <p className="text-muted-foreground">71-75 Shelton Street, Covent Garden,</p>
                  <p className="text-muted-foreground">London, WC2H 9JQ, United Kingdom.</p>
                  <div className="flex items-center gap-2 text-primary pt-2">
                    <Mail className="w-4 h-4" />
                    <span className="text-xs">support@giei-global.org</span>
                  </div>
                </div>
              </div>
              <div className="md:text-right">
                <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Payment Details</h4>
                <div className="space-y-2">
                  <p className="text-sm">Item: <span className="text-muted-foreground">Scholarship Assessment Fee</span></p>
                  <p className="text-sm">Amount: <span className="text-xl font-bold text-white">৳ ৫০০.০০</span></p>
                  <p className="text-sm">Status: <span className="text-secondary font-bold">Paid</span></p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <h4 className="font-bold flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                পরবর্তী নির্দেশনা
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                আপনার আবেদনটি সফলভাবে গৃহীত হয়েছে। আগামী ৪-৭ কার্যদিবসের মধ্যে আপনার প্রদত্ত তথ্যসমূহ ভেরিফিকেশন সম্পন্ন হবে। ভেরিফিকেশন শেষ হলে আপনি কুইজ পরীক্ষায় অংশ নেওয়ার জন্য একটি ইমেইল এবং এসএমএস পাবেন।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full h-14 font-bold gap-2">
                <Download className="w-5 h-5" /> Download PDF Receipt
              </Button>
              <Button variant="outline" className="flex-1 border-white/10 rounded-full h-14 font-bold gap-2">
                <Printer className="w-5 h-5" /> Print Invoice
              </Button>
            </div>
          </CardContent>

          <div className="bg-primary/5 p-4 text-center border-t border-white/5">
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em]">
              Officially issued by Global IT Excellence Initiative, London, UK
            </p>
          </div>
        </Card>

        <div className="mt-12 text-center">
          <Link href="/">
            <Button variant="link" className="text-muted-foreground hover:text-primary">
              হোমপেজে ফিরে যান
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
