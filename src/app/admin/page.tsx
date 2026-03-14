
"use client";

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  CreditCard, 
  CheckCircle, 
  TrendingUp,
  Clock,
  ArrowUpRight,
  Cpu,
  Loader2
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const { firestore } = useFirestore();

  const usersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'users'), orderBy('registrationDate', 'desc'), limit(10));
  }, [firestore]);

  const { data: recentUsers, isLoading } = useCollection(usersQuery);

  // Mock stats data (would normally be calculated from firestore collections)
  const stats = [
    { label: 'Total Applicants', value: '1,245', icon: Users, color: 'text-primary', trend: '+12%' },
    { label: 'Verified Payments', value: '1,120', icon: CreditCard, color: 'text-secondary', trend: '+8%' },
    { label: 'Passed Quiz', value: '845', icon: CheckCircle, color: 'text-primary', trend: '+15%' },
    { label: 'Success Rate', value: '92%', icon: TrendingUp, color: 'text-secondary', trend: '+2%' },
  ];

  const chartData = [
    { name: 'Jan', applicants: 400, payments: 240 },
    { name: 'Feb', applicants: 300, payments: 139 },
    { name: 'Mar', applicants: 200, payments: 980 },
    { name: 'Apr', applicants: 278, payments: 390 },
    { name: 'May', applicants: 189, payments: 480 },
    { name: 'Jun', applicants: 239, payments: 380 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="px-4 py-2 bg-primary/10 rounded-xl border border-primary/20 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold text-primary">Last updated: Just now</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="glass-panel border-none">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-2xl bg-white/5", stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-secondary bg-secondary/10 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.trend}
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1 font-medium">{stat.label}</p>
              <h3 className="text-2xl font-black font-headline tracking-tight">{stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-panel border-none p-6">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-lg font-headline">Registration Trends</CardTitle>
          </CardHeader>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorApplicants" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: 'none', borderRadius: '12px' }}
                  itemStyle={{ color: 'hsl(var(--primary))' }}
                />
                <Area type="monotone" dataKey="applicants" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorApplicants)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="glass-panel border-none p-6">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-lg font-headline">Recent Applicants</CardTitle>
          </CardHeader>
          <div className="space-y-6">
            {isLoading ? (
              <div className="flex justify-center p-8"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
            ) : recentUsers?.map((user: any) => (
              <div key={user.id} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/50 transition-colors">
                  <Users className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">{user.fullName}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{user.institution}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-secondary">SUCCESS</p>
                  <p className="text-[8px] text-muted-foreground">Just now</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
