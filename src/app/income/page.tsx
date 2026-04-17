
"use client";

import React, { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useFinance } from '@/hooks/use-finance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Wallet, Calendar, FileText, IndianRupee, Trash2, UserCheck } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

function IncomeContent() {
  const { incomes, addIncome, deleteIncome, totalIncome } = useFinance();
  const { toast } = useToast();
  const [amount, setAmount] = useState('');
  const [traderName, setTraderName] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    setDate(format(new Date(), 'yyyy-MM-dd'));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !traderName) return;

    addIncome({
      amount: parseFloat(amount),
      traderName,
      description,
      date
    });

    setAmount('');
    setTraderName('');
    setDescription('');
    setDate(format(new Date(), 'yyyy-MM-dd'));

    toast({
      title: "Collection Recorded",
      description: `₹${amount} received from ${traderName} by GM.`,
    });
  };

  return (
    <div className="space-y-8">
      {/* Overview Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-lg overflow-hidden group bg-white">
          <CardContent className="p-0">
            <div className="flex items-stretch h-32">
              <div className="bg-blue-600 w-3 flex items-center justify-center"></div>
              <div className="flex-1 p-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1">
                  <Wallet className="w-4 h-4 text-muted-foreground" />
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Received</p>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary">
                  ₹{totalIncome.toLocaleString()}
                </h3>
                <p className="text-[10px] text-muted-foreground italic mt-1">Vyapari → GM</p>
              </div>
              <div className="pr-6 flex items-center">
                <div className="bg-blue-600/10 p-3 rounded-2xl">
                  <Wallet className="w-8 h-8 text-blue-600" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Card */}
        <Card className="shadow-xl border-none h-fit">
          <CardHeader className="bg-primary/5 rounded-t-xl border-b pb-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg text-white">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-xl font-headline font-bold">Trader Collection</CardTitle>
                <CardDescription>GM receives money from Vyapari.</CardDescription>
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
                <Label htmlFor="trader" className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-primary" />
                  Trader (Vyapari) Name
                </Label>
                <Input 
                  id="trader" 
                  placeholder="Enter trader name" 
                  value={traderName} 
                  onChange={(e) => setTraderName(e.target.value)} 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount" className="flex items-center gap-2">
                  <IndianRupee className="w-4 h-4 text-primary" />
                  Amount Received (₹)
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
                  Additional Notes
                </Label>
                <Textarea 
                  id="description" 
                  placeholder="e.g., Advance for banana ripening" 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-xl text-lg transition-all active:scale-95">
                Confirm Collection (GM)
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* List Card */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-xl border-none">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-headline font-bold">Vyapari Collections</CardTitle>
                <CardDescription>History of funds received by GM from traders.</CardDescription>
              </div>
              <div className="bg-blue-50 px-4 py-2 rounded-xl text-primary font-bold border border-blue-100">
                Total: ₹{totalIncome.toLocaleString()}
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px] w-full pr-4">
                {incomes.length > 0 ? (
                  <Table>
                    <TableHeader className="sticky top-0 bg-white z-10">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[120px]">Date</TableHead>
                        <TableHead>Trader Name</TableHead>
                        <TableHead>Notes</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {incomes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((income) => (
                        <TableRow key={income.id} className="group transition-colors">
                          <TableCell className="font-medium text-muted-foreground">{income.date}</TableCell>
                          <TableCell className="font-bold text-primary">{income.traderName}</TableCell>
                          <TableCell className="text-sm italic text-muted-foreground">{income.description}</TableCell>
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
                    <p>No collections recorded yet.</p>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function IncomePage() {
  return (
    <AppShell>
      <IncomeContent />
    </AppShell>
  );
}
