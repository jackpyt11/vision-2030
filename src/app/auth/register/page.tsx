
"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Cpu, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-20 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 -z-10 opacity-10 blur-[100px] bg-secondary"></div>
      
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>ফিরে যান</span>
        </Link>
      </div>

      <Card className="w-full max-w-2xl glass-panel border-none">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
            <Cpu className="w-8 h-8 text-secondary" />
          </div>
          <CardTitle className="text-3xl font-headline">আবেদন ফরম</CardTitle>
          <CardDescription>Vision-2030 স্কলারশিপের জন্য সঠিক তথ্য প্রদান করুন</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">পুরো নাম</label>
            <Input placeholder="আপনার নাম" className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">ইমেইল এড্রেস</label>
            <Input type="email" placeholder="email@example.com" className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">ফোন নাম্বার</label>
            <Input placeholder="০১X-XXXXXXXX" className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">শিক্ষা প্রতিষ্ঠান</label>
            <Input placeholder="আপনার শিক্ষা প্রতিষ্ঠানের নাম" className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">পাসওয়ার্ড</label>
            <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">পাসওয়ার্ড নিশ্চিত করুন</label>
            <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10" />
          </div>
          <div className="md:col-span-2 space-y-4 pt-4">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <input type="checkbox" className="mt-1 accent-primary" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                আমি অঙ্গীকার করছি যে উপরে প্রদত্ত সকল তথ্য সত্য। ভুল তথ্য প্রদানের কারণে আমার আবেদন বাতিল হলে কর্তৃপক্ষ দায়ী থাকবে না।
              </p>
            </div>
            <Button className="w-full h-12 bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-xl font-bold">
              আবেদন সম্পন্ন করুন
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 text-center">
          <p className="text-sm text-muted-foreground">
            ইতিমধ্যে আবেদন করেছেন? <Link href="/auth/login" className="text-primary hover:underline">লগইন করুন</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
