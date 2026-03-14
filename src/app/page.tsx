
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Journey } from '@/components/Journey';
import { Stats } from '@/components/Stats';
import { Eligibility } from '@/components/Eligibility';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import Image from 'next/image';
import { ShieldCheck, Info } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const partnerLogo1 = PlaceHolderImages.find(img => img.id === 'partner-logo-1');
  const partnerLogo2 = PlaceHolderImages.find(img => img.id === 'partner-logo-2');

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Journey />
      <Stats />
      
      {/* Our Mission & Partners */}
      <section id="goal" className="section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-8 font-headline">ভিশন ও পার্টনার্স</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-16">
            আমাদের মূল লক্ষ্য বাংলাদেশের প্রতিটি মেধাবী শিক্ষার্থীকে আধুনিক প্রযুক্তিতে দক্ষ করে তোলা এবং গ্লোবাল আইটি মার্কেটে তাদের অবস্থান সুদৃঢ় করা।
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <div className="flex flex-col items-center gap-2">
              <Image 
                src={partnerLogo1?.imageUrl || "https://picsum.photos/seed/ndt/200/80"} 
                alt="Nordic Development Trust (NDT)" 
                width={200} 
                height={80} 
                className="object-contain" 
                data-ai-hint="trust logo"
              />
              <span className="text-xs font-medium uppercase tracking-widest">Nordic Development Trust (NDT)</span>
            </div>
            <Image 
              src={partnerLogo2?.imageUrl || "https://picsum.photos/seed/partner2/200/80"} 
              alt="Tech Partner" 
              width={200} 
              height={80} 
              className="object-contain"
              data-ai-hint="company logo"
            />
            <Image 
              src="https://picsum.photos/seed/partner3/200/80" 
              alt="IT Support" 
              width={200} 
              height={80} 
              className="object-contain"
              data-ai-hint="tech brand"
            />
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
                <p className="text-sm text-primary/80">আমাদের প্রতিটি ট্রানজ্যাকশন আন্তর্জাতিক মানদণ্ডে অডিট করা হয় এবং প্রকল্পের সকল ব্যয় আমাদের গ্লোবাল পার্টনার 'Nordic Development Trust (NDT)' দ্বারা সরাসরি তদারকি করা হয়।</p>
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
