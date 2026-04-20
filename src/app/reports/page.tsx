
"use client";

import React, { useState, useMemo } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useFinance, MemberId } from '@/hooks/use-finance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  Printer, 
  BarChart3, 
  FileSpreadsheet, 
  FileJson, 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  HandCoins,
  History,
  User,
  ArrowRight
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

function ReportsContent() {
  const { totalIncome, totalSpent, totalRemaining, totalDistributedByGM, memberSummaries, expenses } = useFinance();
  const { toast } = useToast();
  const [selectedMember, setSelectedMember] = useState<MemberId | null>(null);

  const handleExport = (type: string) => {
    toast({
      title: "Export Started",
      description: `Preparing chamber financial report as ${type}...`,
    });
  };

  const memberExpenses = useMemo(() => {
    if (!selectedMember) return [];
    return expenses
      .filter(e => e.memberId === selectedMember)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [selectedMember, expenses]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-lg border-l-4 border-primary no-print">
        <div>
          <h2 className="text-2xl font-headline font-bold text-primary">Chamber Financial Report</h2>
          <p className="text-muted-foreground text-sm">Overview of collections, distributions, and balances.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => handleExport('PDF')}>
            <Download className="w-4 h-4" /> PDF
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => handleExport('Excel')}>
            <FileSpreadsheet className="w-4 h-4" /> Excel
          </Button>
          <Button className="bg-primary gap-2" onClick={() => window.print()}>
            <Printer className="w-4 h-4" /> Print
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ReportSummaryCard 
          title="Trader Collections" 
          amount={totalIncome} 
          subtitle="Received by GM"
          icon={Wallet}
        />
        <ReportSummaryCard 
          title="GM Distribution" 
          amount={totalDistributedByGM} 
          subtitle="Distributed to others"
          icon={HandCoins}
        />
        <ReportSummaryCard 
          title="Total Expenditure" 
          amount={totalSpent} 
          subtitle="Spent by all members"
          icon={TrendingDown}
          isDestructive
        />
        <ReportSummaryCard 
          title="Chamber Net" 
          amount={totalRemaining} 
          subtitle="Remaining funds"
          icon={TrendingUp}
          isPositive
        />
      </div>

      {/* Simplified Expense Review Section */}
      <Card className="border-none shadow-xl bg-white no-print">
        <CardHeader className="border-b bg-slate-50/50">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-primary" />
            <CardTitle className="font-headline font-bold text-xl text-primary">Quick Expense Review</CardTitle>
          </div>
          <CardDescription>Click a member to see their simplified sequence list of expenses.</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2 mb-8">
            {['GM', 'SYT', 'GKT', 'YKT'].map((id) => (
              <Button
                key={id}
                variant={selectedMember === id ? 'default' : 'outline'}
                onClick={() => setSelectedMember(id as MemberId)}
                className={`px-8 py-6 rounded-xl font-bold text-lg transition-all ${
                  selectedMember === id 
                  ? 'bg-primary shadow-lg scale-105' 
                  : 'hover:border-primary hover:text-primary'
                }`}
              >
                {id}
              </Button>
            ))}
          </div>

          {selectedMember ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex items-center gap-2 pb-4 border-b border-dashed">
                <ArrowRight className="w-4 h-4 text-secondary" />
                <h3 className="font-headline font-bold text-lg">Detailed Sequence for {selectedMember}</h3>
              </div>
              
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-8">
                  {memberExpenses.map((e) => (
                    <div key={e.id} className="group">
                      <div className="text-sm font-bold text-muted-foreground mb-1">
                        {e.date}
                      </div>
                      <div className="text-base font-bold text-primary mb-1 uppercase tracking-wider">
                        {e.memberId}
                      </div>
                      <div className="flex justify-between items-baseline border-b pb-2 group-last:border-none">
                        <span className="text-lg font-bold text-slate-800 uppercase">
                          {e.notes || 'UNSPECIFIED'}
                        </span>
                        <span className="text-xl font-bold text-red-600 font-mono">
                          ₹{e.amount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                  {memberExpenses.length === 0 && (
                    <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed">
                      <p className="text-muted-foreground italic">No expenses recorded for {selectedMember} yet.</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed">
              <User className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-muted-foreground font-medium">Select a member from above to view their expense list.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Member Performance Table (Printable) */}
      <Card className="border-none shadow-lg print:shadow-none print:border overflow-hidden">
        <CardHeader className="bg-slate-50 rounded-t-xl border-b">
          <CardTitle className="font-headline font-bold text-xl">Member Performance Summary</CardTitle>
          <CardDescription>Individual pot sizes (managed by GM) vs actual expenses.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/50">
                <TableHead className="font-bold py-4">Member</TableHead>
                <TableHead className="text-right font-bold">Pot/Allocation</TableHead>
                <TableHead className="text-right font-bold">Spent</TableHead>
                <TableHead className="text-right font-bold">Current Balance</TableHead>
                <TableHead className="text-right font-bold no-print">Usage %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {memberSummaries.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-bold text-primary">
                    {m.name} 
                    {m.id === 'GM' && <span className="ml-2 text-[10px] bg-primary text-white px-1.5 py-0.5 rounded">Central Manager</span>}
                  </TableCell>
                  <TableCell className="text-right font-semibold text-blue-700">₹{m.allocated.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-semibold text-red-600">₹{m.spent.toLocaleString()}</TableCell>
                  <TableCell className={`text-right font-bold ${m.balance < 0 ? 'text-destructive' : 'text-green-600'}`}>
                    ₹{m.balance.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right no-print">
                    <div className="flex items-center justify-end gap-2">
                      <span className="text-xs font-bold text-muted-foreground">
                        {Math.round((m.spent / (m.allocated || 1)) * 100)}%
                      </span>
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-secondary" 
                          style={{ width: `${Math.min(100, (m.spent / (m.allocated || 1)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function ReportSummaryCard({ title, amount, subtitle, icon: Icon, isDestructive, isPositive }: any) {
  return (
    <Card className="border-none shadow-md bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-2">
          <Icon className={`w-3 h-3 ${isDestructive ? 'text-destructive' : isPositive ? 'text-green-600' : 'text-primary'}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className={`text-xl font-headline font-bold ${isDestructive ? 'text-destructive' : isPositive ? 'text-green-600' : 'text-foreground'}`}>
          ₹{amount.toLocaleString()}
        </p>
        <p className="text-[10px] text-muted-foreground mt-1">{subtitle}</p>
      </CardContent>
    </Card>
  );
}

export default function ReportsPage() {
  return (
    <AppShell>
      <ReportsContent />
    </AppShell>
  );
}
