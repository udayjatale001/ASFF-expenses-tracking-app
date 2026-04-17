
"use client";

import React, { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { FinanceProvider, useFinance, MemberId } from '@/hooks/use-finance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, HandCoins, Calendar, Info, Trash2, ShieldCheck } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

function MembersContent() {
  const { allocations, addAllocation, deleteAllocation, memberSummaries, totalAllocated } = useFinance();
  const { toast } = useToast();
  
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [memberId, setMemberId] = useState<MemberId | ''>('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description || !memberId) return;

    addAllocation({
      amount: parseFloat(amount),
      description,
      date,
      memberId: memberId as MemberId
    });

    setAmount('');
    setDescription('');
    setMemberId('');
    toast({
      title: "Funds Allocated",
      description: `Distributed ₹${amount} to ${memberId}.`,
    });
  };

  return (
    <div className="space-y-8">
      {/* Allocation Form Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="shadow-xl border-none">
          <CardHeader className="bg-secondary/10 rounded-t-xl border-b pb-6">
            <div className="flex items-center gap-3">
              <div className="bg-secondary p-2 rounded-lg text-primary">
                <HandCoins className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-xl font-headline font-bold">Distribute Funds</CardTitle>
                <CardDescription>Allocate chamber money to individuals.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Member</Label>
                <Select value={memberId} onValueChange={(val) => setMemberId(val as MemberId)}>
                  <SelectTrigger className="py-6">
                    <SelectValue placeholder="Select Member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GKT">GKT</SelectItem>
                    <SelectItem value="SYT">SYT</SelectItem>
                    <SelectItem value="GM">GM</SelectItem>
                    <SelectItem value="YKT">YKT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Amount (₹)</Label>
                  <Input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0" required />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={date} onChange={e => setDate(e.target.value)} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Notes</Label>
                <Input value={description} onChange={e => setDescription(e.target.value)} placeholder="Reason for allocation" required />
              </div>
              <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-primary font-bold py-6 rounded-xl transition-all">
                Allocate Money
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recent Allocation List */}
        <Card className="lg:col-span-2 shadow-xl border-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-headline font-bold">Allocation History</CardTitle>
              <CardDescription>Money distributed to members.</CardDescription>
            </div>
            <div className="text-right">
              <span className="text-xs text-muted-foreground uppercase tracking-widest block font-bold">Total Distributed</span>
              <span className="text-xl font-bold text-primary">₹{totalAllocated.toLocaleString()}</span>
            </div>
          </CardHeader>
          <CardContent>
            {allocations.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Member</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allocations.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((item) => (
                    <TableRow key={item.id} className="group">
                      <TableCell className="text-muted-foreground text-xs">{item.date}</TableCell>
                      <TableCell><span className="bg-primary/10 text-primary px-2 py-0.5 rounded font-bold text-xs">{item.memberId}</span></TableCell>
                      <TableCell className="text-sm">{item.description}</TableCell>
                      <TableCell className="text-right font-bold">₹{item.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="opacity-0 group-hover:opacity-100 text-destructive h-8 w-8"
                          onClick={() => deleteAllocation(item.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-20 text-muted-foreground italic">No allocations recorded yet.</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Member Profile Summaries Grid */}
      <h3 className="text-2xl font-headline font-bold text-primary flex items-center gap-3">
        <Users className="w-6 h-6 text-secondary" />
        Member Accounts Overview
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {memberSummaries.map((summary) => (
          <Card key={summary.id} className="border-none shadow-lg group hover:-translate-y-1 transition-transform duration-300 bg-white">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
                    {summary.id}
                  </div>
                  <CardTitle className="text-lg">{summary.name}</CardTitle>
                </div>
                <ShieldCheck className="w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-2">
                <div className="bg-slate-50 p-3 rounded-xl">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest block mb-1">Current Balance</span>
                  <p className={`text-2xl font-headline font-bold ${summary.balance < 0 ? 'text-destructive' : 'text-green-600'}`}>
                    ₹{summary.balance.toLocaleString()}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground uppercase font-bold tracking-tighter">Received</span>
                    <span className="text-blue-600 font-bold">₹{summary.allocated.toLocaleString()}</span>
                  </div>
                  <div className="flex flex-col border-l pl-2">
                    <span className="text-muted-foreground uppercase font-bold tracking-tighter">Spent</span>
                    <span className="text-red-500 font-bold">₹{summary.spent.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function MembersPage() {
  return (
    <FinanceProvider>
      <AppShell>
        <MembersContent />
      </AppShell>
    </FinanceProvider>
  );
}
