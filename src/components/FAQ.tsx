
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "আমি কি সত্যিই ল্যাপটপ পাবো?",
    a: "হ্যাঁ, যদি আপনি কুইজ পরীক্ষায় মেধা তালিকায় স্থান পান এবং আপনার প্রদানকৃত তথ্য সঠিক থাকে, তবে আপনি অবশ্যই ল্যাপটপ পাবেন। এটি একটি মেধাভিত্তিক মেগা প্রজেক্ট।"
  },
  {
    q: "কুইজ পরীক্ষায় কি ধরণের প্রশ্ন আসবে?",
    a: "সাধারণ জ্ঞান, আইসিটি (ICT) এবং বেসিক কম্পিউটার চালনা সম্পর্কিত মোট ৫০টি মাল্টিপল চয়েস (MCQ) প্রশ্ন থাকবে।"
  },
  {
    q: "আবেদনের ফি কেন নেওয়া হচ্ছে?",
    a: "প্রকল্পটি পরিচালনার জন্য ব্যবহৃত হাই-স্পিড সার্ভার মেইনটেন্যান্স, কুইজ পোর্টাল ডেভেলপমেন্ট এবং ডাটাবেস সিকিউরিটি নিশ্চিত করার জন্য এই নামমাত্র ফি নেওয়া হয়।"
  },
  {
    q: "ল্যাপটপ কি কুরিয়ারে পাঠানো হবে নাকি সশরীরে নিতে হবে?",
    a: "বিজয়ীদের ঠিকানায় বিশ্বস্ত কুরিয়ার সার্ভিসের মাধ্যমে ল্যাপটপটি পৌঁছে দেওয়া হবে। আপনাকে সশরীরে কোথাও আসতে হবে না।"
  }
];

export function FAQ() {
  return (
    <section id="faq" className="section-padding bg-card/10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl mb-4 font-headline">সাধারণ জিজ্ঞাসা (FAQ)</h2>
          <p className="text-muted-foreground">আবেদন করার আগে আপনার মনে থাকা প্রশ্নগুলোর উত্তর এখান থেকে দেখে নিন।</p>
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
