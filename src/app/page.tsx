
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Journey } from '@/components/Journey';
import { Stats } from '@/components/Stats';
import { Eligibility } from '@/components/Eligibility';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import Image from 'next/image';
import { ShieldCheck, Info, Laptop } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export default function Home() {
  const jananiLogo = PlaceHolderImages.find(img => img.id === 'partner-janani');
  const microsoftLogo = PlaceHolderImages.find(img => img.id === 'partner-microsoft');
  const hpLogo = PlaceHolderImages.find(img => img.id === 'partner-hp');
  const dellLogo = PlaceHolderImages.find(img => img.id === 'partner-dell');

  const partners = [
    { name: "Janani Computer Hub", logo: jananiLogo?.imageUrl },
    { name: "Microsoft", logo: microsoftLogo?.imageUrl },
    { name: "HP", logo: hpLogo?.imageUrl },
    { name: "Dell", logo: dellLogo?.imageUrl },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Journey />
      <Stats />
      
      {/* Our Mission & Partners */}
      <section id="goal" className="section-padding overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-8 font-headline">আমাদের লক্ষ্য: ২০৩০ সালের মধ্যে ডিজিটাল বাংলাদেশ বিপ্লব।</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-16 leading-relaxed">
            ভিশন-২০৩০ একটি অলাভজনক ও মেধাভিত্তিক উদ্যোগ। আমাদের মূল লক্ষ্য হলো বাংলাদেশের প্রতিটি মেধাবী শিক্ষার্থীর হাতে উন্নত প্রযুক্তি পৌঁছে দেওয়া, যাতে অর্থাভাবে কারো স্বপ্ন থেমে না যায়।
          </p>
          
          <div className="relative mt-20">
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full -z-10"></div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-10">আমাদের গর্বিত পার্টনার্স</h4>
            
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent className="-ml-4 md:-ml-8">
                {partners.map((partner, index) => (
                  <CarouselItem key={index} className="pl-4 md:pl-8 basis-1/2 md:basis-1/4">
                    <div className="p-6 glass-panel rounded-2xl flex flex-col items-center justify-center gap-4 grayscale hover:grayscale-0 transition-all duration-500 hover:border-primary/50 group">
                      <div className="relative w-full h-16">
                        <Image 
                          src={partner.logo || "https://picsum.photos/seed/tech/200/80"} 
                          alt={partner.name} 
                          fill 
                          className="object-contain" 
                          data-ai-hint="company logo"
                        />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                        {partner.name}
                      </span>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>

      <Eligibility />

      {/* Transparency & Gallery */}
      <section className="section-padding bg-card/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="flex items-center gap-2 text-primary font-bold mb-4">
                <ShieldCheck className="w-6 h-6" />
                <span>ট্রাস্ট ও স্বচ্ছতা</span>
              </div>
              <h2 className="text-3xl md:text-5xl mb-6 font-headline">আমরা কেন ফি গ্রহণ করি?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                প্রকল্পটি পরিচালনার জন্য ব্যবহৃত সার্ভার মেইনটেন্যান্স, কুইজ পোর্টাল ডেভেলপমেন্ট এবং অ্যাসেসমেন্ট প্রসেসিং টিমের পারিশ্রমিক নিশ্চিত করার জন্য এই নামমাত্র ফি নেওয়া হয়। এটি প্রকল্পের স্থায়িত্ব এবং বিজয়ীদের কাছে ল্যাপটপ পৌঁছানোর লজিস্টিক সাপোর্ট নিশ্চিত করে।
              </p>
              <div className="flex gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
                <Info className="w-6 h-6 text-primary shrink-0" />
                <p className="text-sm text-primary/80">আমাদের প্রতিটি ট্রানজ্যাকশন আন্তর্জাতিক মানদণ্ডে অডিট করা হয় এবং প্রকল্পের সকল ব্যয় আমাদের গ্লোবাল পার্টনারদের দ্বারা সরাসরি তদারকি করা হয়।</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden glass-panel">
                  <Image src="https://picsum.photos/seed/winner1/400/400" alt="Winner" fill className="object-cover" data-ai-hint="student laptop" />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden glass-panel">
                  <Image src="https://picsum.photos/seed/winner2/400/600" alt="Winner" fill className="object-cover" data-ai-hint="happy student" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden glass-panel">
                  <Image src="https://picsum.photos/seed/winner3/400/600" alt="Winner" fill className="object-cover" data-ai-hint="learning tech" />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden glass-panel">
                  <Image src="https://picsum.photos/seed/winner4/400/400" alt="Winner" fill className="object-cover" data-ai-hint="laptop success" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ />
      <Footer />
    </main>
  );
}
