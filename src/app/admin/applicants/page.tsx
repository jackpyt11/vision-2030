
"use client";

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  ExternalLink,
  Cpu,
  Loader2
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

export default function ApplicantsPage() {
  const { firestore } = useFirestore();
  const [searchTerm, setSearchTerm] = useState("");

  const usersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'users'), orderBy('registrationDate', 'desc'));
  }, [firestore]);

  const { data: users, isLoading } = useCollection(usersQuery);

  const filteredUsers = users?.filter(user => 
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.trackingId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Applicant Management</h1>
          <p className="text-muted-foreground">Manage and verify all scholarship applicants.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl gap-2">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, email or ID..." 
            className="pl-12 h-12 bg-white/5 border-white/10 rounded-xl"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 w-12 rounded-xl border-white/10 p-0">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      <div className="glass-panel rounded-2xl border-none overflow-hidden">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="font-bold">Applicant</TableHead>
              <TableHead className="font-bold">Institution</TableHead>
              <TableHead className="font-bold">Tracking ID</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="font-bold">Score</TableHead>
              <TableHead className="text-right font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
                </TableCell>
              </TableRow>
            ) : filteredUsers?.map((user) => (
              <TableRow key={user.id} className="border-white/5 hover:bg-white/[0.02] transition-colors">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{user.fullName[0]}</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm">{user.fullName}</p>
                      <p className="text-[10px] text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium">{user.institution}</TableCell>
                <TableCell>
                  <code className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/10">{user.trackingId}</code>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20 uppercase text-[8px] font-bold">
                    {user.paymentStatus}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-xs font-bold">{user.quizScore || 'N/A'}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
