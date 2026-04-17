
"use client";

import React, { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useFinance, MemberId } from '@/hooks/use-finance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Users, HandCoins, ShieldCheck, Trash2, Calendar, FilterX, Search } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

function MembersContent() {
  const { allocations, addAllocation, deleteAllocation, memberSummaries, totalDistributedByGM } = useFinance();
  const { toast } = useToast();
  
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [memberId, setMemberId] = useState<Exclude<MemberId, 'GM'> | ''>('');
  const [date, setDate] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDate(format(new Date(), 'yyyy-MM-dd'));
  }, []);

  if (!mounted) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !memberId) return;

    addAllocation({
      amount: parseFloat(amount),
      description,
      date,
      memberId: memberId as Exclude<MemberId, 'GM'>
    });

    setAmount('');
    setDescription('');
    setMemberId('');
    toast({
      title: "Funds Distributed",
      description: `GM allocated ₹${amount} to ${memberId}.`,
    });
  };

  const filteredAllocations = filterDate 
    ? allocations.filter(a => a.date === filterDate)
    : allocations;

  const filteredTotal = filteredAllocations.reduce((acc, curr) => acc + curr.amount, 0);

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
                <CardTitle className="text-xl font-headline font-bold">GM Distribution</CardTitle>
                <CardDescription>GM gives funds to team members.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Recipient Member</Label>
                <Select value={memberId} onValueChange={(val) => setMemberId(val as Exclude<MemberId, 'GM'>)}>
                  <SelectTrigger className="py-6">
                    <SelectValue placeholder="Select Member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GKT">GKT</SelectItem>
                    <SelectItem value="SYT">SYT</SelectItem>
                    <SelectItem value="YKT">YKT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Amount (₹)</Label>
                  <input 
                    type="number" 
                    value={amount} 
                    onChange={e => setAmount(e.target.value)} 
                    placeholder="0" 
                    required 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <input 
                    type="date" 
                    value={date} 
                    onChange={e => setDate(e.target.value)} 
                    required 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Allocation Notes</Label>
                <input 
                  value={description} 
                  onChange={e => setDescription(e.target.value)} 
                  placeholder="e.g. Fuel budget for week"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-primary font-bold py-6 rounded-xl transition-all">
                Distribute Funds
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recent Allocation List */}
        <Card className="lg:col-span-2 shadow-xl border-none">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-headline font-bold">Distribution History</CardTitle>
              <CardDescription>Funds moved from GM to others.</CardDescription>
            </div>
            <div className="flex flex-col sm:items-end gap-2">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input 
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="pl-9 h-9 w-40 text-xs rounded-lg border bg-slate-50 border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                {filterDate && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setFilterDate('')}
                    className="h-9 w-9 text-muted-foreground hover:text-destructive"
                  >
                    <FilterX className="w-4 h-4" />
                  </Button>
                )}
              </div>
              <div className="text-right">
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest block font-bold">
                  {filterDate ? `Total on ${filterDate}` : 'Total Distributed'}
                </span>
                <span className="text-xl font-bold text-primary">₹{filteredTotal.toLocaleString()}</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[400px] w-full">
              {filteredAllocations.length > 0 ? (
                <Table>
                  <TableHeader className="sticky top-0 bg-white z-10 shadow-sm">
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>To Member</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAllocations.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((item) => (
                      <TableRow key={item.id} className="group hover:bg-slate-50/50">
                        <TableCell className="text-muted-foreground text-xs">{item.date}</TableCell>
                        <TableCell>
                          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded font-bold text-xs">
                            {item.memberId}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm max-w-[200px] truncate">{item.description}</TableCell>
                        <TableCell className="text-right font-bold text-blue-700">₹{item.amount.toLocaleString()}</TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="opacity-0 group-hover:opacity-100 text-destructive h-8 w-8 transition-opacity"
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
                <div className="text-center py-32 text-muted-foreground flex flex-col items-center gap-4">
                  <Search className="w-12 h-12 opacity-20" />
                  <p className="italic">No distributions found {filterDate ? `for ${filterDate}` : 'yet'}.</p>
                  {filterDate && (
                    <Button variant="link" onClick={() => setFilterDate('')}>Show all records</Button>
                  )}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Member Profile Summaries Grid */}
      <h3 className="text-2xl font-headline font-bold text-primary flex items-center gap-3">
        <Users className="w-6 h-6 text-secondary" />
        Member Account Status
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {memberSummaries.map((summary) => (
          <Card key={summary.id} className={`border-none shadow-lg group hover:-translate-y-1 transition-transform duration-300 ${summary.id === 'GM' ? 'bg-slate-50 border-2 border-primary/20' : 'bg-white'}`}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-lg ${summary.id === 'GM' ? 'bg-primary' : 'bg-secondary'}`}>
                    {summary.id}
                  </div>
                  <CardTitle className="text-lg">{summary.name}</CardTitle>
                </div>
                {summary.id === 'GM' && <ShieldCheck className="w-5 h-5 text-primary" />}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-2">
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest block mb-1">Current Balance</span>
                  <p className={`text-2xl font-headline font-bold ${summary.balance < 0 ? 'text-destructive' : 'text-green-600'}`}>
                    ₹{summary.balance.toLocaleString()}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground uppercase font-bold tracking-tighter">{summary.id === 'GM' ? 'Kept' : 'Received'}</span>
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
    <AppShell>
      <MembersContent />
    </AppShell>
  );
}
