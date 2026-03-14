
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "এই প্রজেক্টটি কি সম্পূর্ণ ফ্রি?",
    a: "হ্যাঁ, ল্যাপটপটি সম্পূর্ণ ফ্রি দেওয়া হবে। তবে রেজিস্ট্রেশন এবং অ্যাসেসমেন্ট প্রসেসের জন্য একটি নামমাত্র ফি প্রযোজ্য।"
  },
  {
    q: "কুইজ পরীক্ষাটি কখন হবে?",
    a: "আপনার রেজিস্ট্রেশন সম্পন্ন হওয়ার পর ড্যাশবোর্ডে পরীক্ষার সময়সূচী দেখতে পাবেন এবং আপনার ইমেইলে নোটিফিকেশন পাঠানো হবে।"
  },
  {
    q: "ল্যাপটপ কি সারা বাংলাদেশে পাঠানো হয়?",
    a: "হ্যাঁ, বাংলাদেশের যেকোনো প্রান্ত থেকে বিজয়ীরা কুরিয়ারের মাধ্যমে ল্যাপটপটি বুঝে পাবেন।"
  },
  {
    q: "কি কি ডকুমেন্ট প্রয়োজন হবে?",
    a: "জাতীয় পরিচয়পত্র (NID) অথবা জন্ম নিবন্ধন সনদ এবং আপনার শিক্ষা প্রতিষ্ঠানের আইডি কার্ড বা সার্টিফিকেট প্রয়োজন হবে।"
  }
];

export function FAQ() {
  return (
    <section id="faq" className="section-padding bg-card/10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl mb-4 font-headline">সাধারণ কিছু প্রশ্ন</h2>
          <p className="text-muted-foreground">আপনার মনে থাকা প্রশ্নগুলোর উত্তর এখান থেকে দেখে নিতে পারেন।</p>
        </div>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border border-white/5 rounded-xl px-6 bg-card/30">
              <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
