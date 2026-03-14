
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Cpu, ShieldCheck, Loader2, ArrowLeft, Lock } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { auth } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "অ্যাক্সেস অনুমোদিত",
        description: "অ্যাডমিন প্যানেলে স্বাগতম।",
      });
      router.push('/admin');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "অ্যাক্সেস প্রত্যাখ্যাত",
        description: "ভুল ইমেইল বা পাসওয়ার্ড প্রদান করা হয়েছে।",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0D11] px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-5 blur-[120px] bg-primary"></div>
      
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>সাইটে ফিরে যান</span>
        </Link>
      </div>

      <Card className="w-full max-w-md glass-panel border-white/5 shadow-2xl animate-in fade-in zoom-in duration-500">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 border border-primary/20 shadow-lg shadow-primary/10">
            <ShieldCheck className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-2xl font-headline font-black tracking-tighter uppercase">Admin Secure Access</CardTitle>
          <CardDescription className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground mt-2">Vision-2030 Control Center</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Administrator ID</label>
              <div className="relative">
                <Input 
                  type="email" 
                  placeholder="admin@vision2030.org" 
                  className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-primary pl-4"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Access Token (Password)</label>
              <div className="relative">
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-primary pl-4"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-bold shadow-lg shadow-primary/20 mt-4"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Lock className="w-4 h-4 mr-2" />}
              অ্যাক্সেস নিশ্চিত করুন
            </Button>
          </CardContent>
        </form>
        <CardFooter className="flex flex-col gap-4 text-center pb-8">
          <div className="flex items-center gap-2 justify-center py-2 px-4 rounded-lg bg-white/5 border border-white/5">
             <Cpu className="w-3 h-3 text-muted-foreground" />
             <span className="text-[8px] text-muted-foreground font-bold uppercase tracking-[0.3em]">System Version 2.0.4 - GIEI London Audit Ready</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
