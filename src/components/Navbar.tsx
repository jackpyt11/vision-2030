
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Cpu } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
            <Cpu className="w-6 h-6 text-primary" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight">Vision-2030</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#goal" className="hover:text-primary transition-colors">লক্ষ্য</Link>
          <Link href="#eligibility" className="hover:text-primary transition-colors">যোগ্যতা</Link>
          <Link href="#faq" className="hover:text-primary transition-colors">সাধারণ প্রশ্ন</Link>
          <Link href="#results" className="hover:text-primary transition-colors">ফলাফল</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/auth/login">
            <Button variant="ghost" className="hidden sm:inline-flex hover:text-primary">লগইন</Button>
          </Link>
          <Link href="/auth/register">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-semibold">রেজিস্ট্রেশন</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
