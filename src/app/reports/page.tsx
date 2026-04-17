
"use client";

import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { FinanceProvider, useFinance } from '@/hooks/use-finance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Download, Printer, BarChart3, FileSpreadsheet, FileJson, TrendingUp, TrendingDown, Wallet, HandCoins } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function ReportsContent() {
  const { totalIncome, totalSpent, totalRemaining, totalDistributedByGM, memberSummaries } = useFinance();
  const { toast } = useToast();

  const handleExport = (type: string) => {
    toast({
      title: "Export Started",
      description: `Preparing chamber financial report as ${type}...`,
    });
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-lg border-l-4 border-primary">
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

      <Card className="border-none shadow-lg">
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
                <TableHead className="text-right font-bold">Usage %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {memberSummaries.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-bold text-primary">
                    {m.name} 
                    {m.id === 'GM' && <span className="ml-2 text-[10px] bg-primary text-white px-1.5 py-0.5 rounded">Central Manager</span>}
                  </TableCell>
                  <TableCell className="text-right font-semibold text-blue-600">₹{m.allocated.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-semibold text-red-600">₹{m.spent.toLocaleString()}</TableCell>
                  <TableCell className={`text-right font-bold ${m.balance < 0 ? 'text-destructive' : 'text-green-600'}`}>
                    ₹{m.balance.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="shadow-lg border-none">
          <CardHeader>
            <CardTitle className="font-headline font-bold">Management Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
              <p className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground">GM Efficiency:</span> GM currently manages {Math.round((totalDistributedByGM / (totalIncome || 1)) * 100)}% of funds via distribution.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-secondary mt-1.5" />
              <p className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground">Spending Control:</span> Ensure all members reconcile their expense notes daily.
              </p>
            </div>
          </CardContent>
        </Card>
        
        <div className="flex flex-col justify-center gap-4 bg-primary rounded-2xl p-8 text-white shadow-xl shadow-primary/20">
          <BarChart3 className="w-10 h-10 text-secondary" />
          <h4 className="text-xl font-headline font-bold">Full Database Export</h4>
          <p className="text-white/70 text-sm">Download raw data of all trader collections, GM distributions, and member expenses.</p>
          <div className="flex gap-2 mt-2">
            <Button variant="secondary" className="flex-1 font-bold">
              <FileJson className="w-4 h-4 mr-2" /> JSON
            </Button>
            <Button variant="outline" className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20 font-bold">
              <FileSpreadsheet className="w-4 h-4 mr-2" /> CSV
            </Button>
          </div>
        </div>
      </div>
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
    <FinanceProvider>
      <AppShell>
        <ReportsContent />
      </AppShell>
    </FinanceProvider>
  );
}
