
"use client";

import React, { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { FinanceProvider, useFinance } from '@/hooks/use-finance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Wallet, Calendar, FileText, IndianRupee, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

function IncomeContent() {
  const { incomes, addIncome, deleteIncome, totalIncome } = useFinance();
  const { toast } = useToast();
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;

    addIncome({
      amount: parseFloat(amount),
      description,
      date
    });

    setAmount('');
    setDescription('');
    setDate(format(new Date(), 'yyyy-MM-dd'));

    toast({
      title: "Income Recorded",
      description: `Successfully added ₹${amount} to chamber funds.`,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Form Card */}
      <Card className="shadow-xl border-none h-fit">
        <CardHeader className="bg-primary/5 rounded-t-xl border-b pb-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg text-white">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-headline font-bold">Add New Income</CardTitle>
              <CardDescription>Record money received from the chamber.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Date
              </Label>
              <Input 
                id="date" 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount" className="flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-primary" />
                Amount (₹)
              </Label>
              <Input 
                id="amount" 
                type="number" 
                placeholder="0.00" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                Description
              </Label>
              <Textarea 
                id="description" 
                placeholder="e.g., Weekly chamber collection" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                required 
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-xl text-lg transition-all active:scale-95">
              Save Income Record
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* List Card */}
      <div className="lg:col-span-2 space-y-6">
        <Card className="shadow-xl border-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-headline font-bold">Income History</CardTitle>
              <CardDescription>Recent money received from the chamber.</CardDescription>
            </div>
            <div className="bg-blue-50 px-4 py-2 rounded-xl text-primary font-bold border border-blue-100">
              Total: ₹{totalIncome.toLocaleString()}
            </div>
          </CardHeader>
          <CardContent>
            {incomes.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[120px]">Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {incomes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((income) => (
                    <TableRow key={income.id} className="group transition-colors">
                      <TableCell className="font-medium text-muted-foreground">{income.date}</TableCell>
                      <TableCell className="font-semibold text-primary">{income.description}</TableCell>
                      <TableCell className="text-right font-bold text-green-600">₹{income.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="opacity-0 group-hover:opacity-100 text-destructive transition-opacity"
                          onClick={() => deleteIncome(income.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground opacity-50">
                <Wallet className="w-16 h-16 mb-4" />
                <p>No income records yet. Add your first entry.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function IncomePage() {
  return (
    <FinanceProvider>
      <AppShell>
        <IncomeContent />
      </AppShell>
    </FinanceProvider>
  );
}
