
"use client";

import Image from 'next/image';
import { QrCode, Quote, PlayCircle, Star, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const winners = [
  {
    id: "V2030-001",
    name: "মো: আরিফুল ইসলাম",
    district: "দিনাজপুর",
    prize: "HP Core i5 Laptop",
    award: "Vision-2030 Merit Award",
    quote: "আমি প্রথমে বিশ্বাস করিনি, কিন্তু কুইজ দেওয়ার পর ল্যাপটপটি পেয়ে আমার ফ্রিল্যান্সিং ক্যারিয়ার শুরু করতে পেরেছি।",
    image: "https://picsum.photos/seed/winner-ariful/400/500"
  },
  {
    id: "V2030-002",
    name: "তানজিলা আক্তার",
    district: "বগুড়া",
    prize: "Dell Latitude Business Series",
    award: "Academic Excellence Award",
    quote: "মেধার মূল্যায়ন যে এভাবে হতে পারে তা আগে ভাবিনি। এই ল্যাপটপটি আমার স্কিল ডেভেলপমেন্টে অনেক সাহায্য করছে।",
    image: "https://picsum.photos/seed/winner-tanjila/400/500"
  },
  {
    id: "V2030-003",
    name: "রাকিব হাসান",
    district: "সিলেট",
    prize: "HP ProBook Elite",
    award: "Digital Frontier Scholarship",
    quote: "সঠিক সময়ে সঠিক প্রযুক্তি হাতে পাওয়া স্বপ্নের মতো। ভিশন-২০৩০ প্রজেক্টকে অনেক ধন্যবাদ আমার পাশে দাঁড়ানোর জন্য।",
    image: "https://picsum.photos/seed/winner-rakib/400/500"
  }
];

export function Winners() {
  return (
    <section id="results" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 blur-[120px] -z-10 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-secondary font-bold mb-4">
            <Star className="w-5 h-5 fill-secondary" />
            <span>সফলতার গল্প</span>
          </div>
          <h2 className="text-3xl md:text-5xl mb-4 font-headline">বিজয়ীদের তালিকা ও অর্জন</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            যারা আমাদের কুইজে মেধার প্রমাণ দিয়ে ল্যাপটপ জিতে নিয়েছেন এবং ডিজিটাল বাংলাদেশ গড়ার পথে এগিয়ে যাচ্ছেন।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {winners.map((winner, index) => (
            <Card key={index} className="group relative glass-panel border-none overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image 
                  src={winner.image} 
                  alt={winner.name} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint="happy student with laptop"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
                
                {/* Verification QR Code Placeholder */}
                <div className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 group-hover:bg-primary/20 transition-colors">
                  <QrCode className="w-6 h-6 text-white" />
                  <span className="sr-only">Verify ID: {winner.id}</span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <Badge className="mb-3 bg-primary/20 text-primary border-primary/30 backdrop-blur-sm">
                    {winner.award}
                  </Badge>
                  <h4 className="text-2xl font-bold font-headline mb-1">{winner.name}</h4>
                  <p className="text-sm text-primary font-medium flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    {winner.prize}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-2">
                <div className="flex gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-center">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">জেলা</span>
                    <span className="text-sm font-bold">{winner.district}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-center">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">আইডি</span>
                    <span className="text-sm font-bold">{winner.id}</span>
                  </div>
                </div>
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary/10 -z-10" />
                  <p className="text-sm text-muted-foreground italic leading-relaxed pl-4">
                    "{winner.quote}"
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Coming Soon / Urgent CTA */}
        <div className="relative group rounded-3xl overflow-hidden glass-panel border-primary/20 p-1">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 animate-pulse"></div>
          <div className="relative bg-background/60 backdrop-blur-xl rounded-[calc(1.5rem-4px)] p-8 md:p-12 flex flex-col lg:row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold mb-4">
                <Sparkles className="w-3 h-3" />
                <span>পরবর্তী রাউন্ড শুরু হচ্ছে</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold font-headline mb-4">Next Winner Could Be You!</h3>
              <p className="text-muted-foreground text-lg max-w-xl">
                প্রথম ধাপের ১০টি ল্যাপটপ খুব শীঘ্রই বিজয়ীদের হাতে তুলে দেওয়া হবে। আপনার নাম এখানে দেখতে আজই মেধা যাচাই কুইজে অংশগ্রহণ করুন।
              </p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">রেজিস্ট্রেশন শেষ হতে বাকি</p>
                <div className="flex gap-4">
                  {['০২', '১২', '৪৫'].map((time, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-2xl font-bold font-headline">
                        {time}
                      </div>
                      <span className="text-[10px] uppercase mt-1 text-muted-foreground">
                        {i === 0 ? 'দিন' : i === 1 ? 'ঘণ্টা' : 'মিনিট'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-bold px-10 h-14">
                আবেদন নিশ্চিত করুন
              </Button>
            </div>
          </div>
        </div>

        {/* Video Testimonials Preview */}
        <div className="mt-24 text-center">
          <h4 className="text-xl font-bold mb-8 opacity-50">ভিডিও টেস্টিমোনিয়াল</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-video rounded-2xl overflow-hidden glass-panel group cursor-pointer">
                <Image 
                  src={`https://picsum.photos/seed/vid-${i}/400/225`} 
                  alt="Video testimonial" 
                  fill 
                  className="object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 right-2 text-[10px] font-bold text-white/40">
                  বিজয়ীর অভিজ্ঞতা #{i}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
