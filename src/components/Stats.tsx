
"use client";

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';

const initialStats = [
  { label: "মোট বরাদ্দকৃত ল্যাপটপ", value: 5000, suffix: "+" },
  { label: "নিবন্ধিত ছাত্র-ছাত্রী", value: 12450, suffix: "" },
  { label: "সাফল্যের হার", value: 98, suffix: "%" }
];

export function Stats() {
  const [counts, setCounts] = useState(initialStats.map(() => 0));

  useEffect(() => {
    const duration = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);

    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      setCounts(initialStats.map(stat => Math.floor(stat.value * progress)));

      if (frame === totalFrames) clearInterval(timer);
    }, frameRate);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-padding bg-card/20 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialStats.map((stat, index) => (
            <Card key={index} className="p-8 glass-panel border-none text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-headline">
                {counts[index].toLocaleString()}{stat.suffix}
              </div>
              <div className="text-muted-foreground font-medium uppercase tracking-wider text-sm">
                {stat.label}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
