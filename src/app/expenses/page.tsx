
"use client";

import React, { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useFinance, MemberId } from '@/hooks/use-finance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ReceiptIndianRupee, Sparkles, User, Tag, FileText, Trash2, Search, Calendar, FilterX, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { categorizeExpense } from '@/ai/flows/categorize-expense-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const CATEGORIES = [
  'Transport', 'Labor', 'Electricity', 'Maintenance', 'Supplies', 'Rent', 'Utilities', 'Office Supplies', 'Salaries', 'Other'
];

function ExpensesContent() {
  const { expenses, addExpense, deleteExpense, memberSummaries } = useFinance();
  const { toast } = useToast();

  const [isAiCategorizing, setIsAiCategorizing] = useState(false);
  const [memberId, setMemberId] = useState<MemberId | ''>('');
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [search, setSearch] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setDate(format(new Date(), 'yyyy-MM-dd'));
  }, []);

  if (!isMounted) return null;

  const selectedMemberSummary = memberSummaries.find(m => m.id === memberId);
  const isOverspending = selectedMemberSummary && parseFloat(amount) > selectedMemberSummary.balance;

  const handleAiCategorize = async () => {
    if (!notes) {
      toast({
        title: "Input Needed",
        description: "Please write a description in the notes to help AI categorize it.",
        variant: "destructive"
      });
      return;
    }

    setIsAiCategorizing(true);
    try {
      const result = await categorizeExpense({ description: notes });
      setCategory(result.category);
      if (result.category !== 'Other') {
        setCustomCategory('');
      }
      toast({
        title: "AI Suggested Category",
        description: `Based on your notes, this looks like "${result.category}".`,
      });
    } catch (err) {
      toast({
        title: "AI Suggestion Failed",
        description: "Could not categorize automatically. Please select manually.",
        variant: "destructive"
      });
    } finally {
      setIsAiCategorizing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalCategory = category === 'Other' ? customCategory : category;
    
    if (!memberId || !finalCategory || !amount) {
      toast({
        title: "Missing Information",
        description: "Please ensure all required fields are filled.",
        variant: "destructive"
      });
      return;
    }

    if (isOverspending) {
      toast({
        title: "Balance Warning",
        description: `Expense of ₹${amount} exceeds the available balance of ₹${selectedMemberSummary.balance.toLocaleString()}. Proceeding anyway.`,
        variant: "destructive"
      });
    }

    addExpense({
      memberId: memberId as MemberId,
      category: finalCategory,
      amount: parseFloat(amount),
      date,
      notes
    });

    setMemberId('');
    setCategory('');
    setCustomCategory('');
    setAmount('');
    setNotes('');
    toast({
      title: "Expense Logged",
      description: `Recorded ₹${amount} for ${finalCategory}. Balance updated automatically.`,
    });
  };

  const filteredExpenses = expenses.filter(e => {
    const matchesSearch = 
      e.notes.toLowerCase().includes(search.toLowerCase()) || 
      e.memberId.toLowerCase().includes(search.toLowerCase()) ||
      e.category.toLowerCase().includes(search.toLowerCase());
    const matchesDate = filterDate ? e.date === filterDate : true;
    return matchesSearch && matchesDate;
  });

  const filteredTotal = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Entry Form */}
      <Card className="shadow-2xl border-none h-fit">
        <CardHeader className="bg-primary text-white rounded-t-xl">
          <CardTitle className="text-xl font-headline font-bold flex items-center gap-2">
            <ReceiptIndianRupee className="w-6 h-6 text-secondary" />
            Record New Expense
          </CardTitle>
          <CardDescription className="text-white/70 italic">Add details about money spent.</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <User className="w-4 h-4 text-primary" /> Member
              </Label>
              <Select value={memberId} onValueChange={(val) => setMemberId(val as MemberId)}>
                <SelectTrigger className="py-6"><SelectValue placeholder="Choose Person" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="GKT">GKT</SelectItem>
                  <SelectItem value="SYT">SYT</SelectItem>
                  <SelectItem value="GM">GM</SelectItem>
                  <SelectItem value="YKT">YKT</SelectItem>
                </SelectContent>
              </Select>
              {selectedMemberSummary && (
                <p className="text-[10px] font-bold text-muted-foreground mt-1 px-1">
                  Available Balance: <span className={selectedMemberSummary.balance < 0 ? 'text-destructive' : 'text-green-600'}>
                    ₹{selectedMemberSummary.balance.toLocaleString()}
                  </span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" /> Description/Notes
              </Label>
              <Input 
                value={notes} 
                onChange={e => setNotes(e.target.value)} 
                placeholder="e.g. Paid for truck fuel" 
                className="py-6"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center mb-1">
                <Label className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-primary" /> Category
                </Label>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleAiCategorize}
                  disabled={isAiCategorizing || !notes}
                  className="h-7 text-xs flex items-center gap-1 text-secondary hover:text-secondary hover:bg-secondary/10"
                >
                  <Sparkles className={`w-3 h-3 ${isAiCategorizing ? 'animate-spin' : ''}`} />
                  {isAiCategorizing ? 'Categorizing...' : 'AI Suggest'}
                </Button>
              </div>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="py-6"><SelectValue placeholder="Select Category" /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>

              {category === 'Other' && (
                <div className="mt-2 space-y-2 animate-in fade-in slide-in-from-top-1 duration-200">
                  <Label className="text-xs font-bold text-secondary">Specify Expenditure Type</Label>
                  <Input 
                    value={customCategory} 
                    onChange={e => setCustomCategory(e.target.value)} 
                    placeholder="What did you spend on?" 
                    className="border-secondary/50 focus:ring-secondary py-6"
                    required
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Amount (₹)</Label>
                <Input type="number" value={amount} onChange={e => setAmount(e.target.value)} required placeholder="0" className="py-6" />
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" value={date} onChange={e => setDate(e.target.value)} required className="py-6" />
              </div>
            </div>

            {isOverspending && (
              <Alert variant="destructive" className="bg-destructive/5 border-destructive/20 py-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle className="text-xs font-bold">Balance Warning</AlertTitle>
                <AlertDescription className="text-[10px]">
                  This expense exceeds the member's current balance.
                </AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-primary font-bold py-6 rounded-xl mt-4">
              Save Expense Entry
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Expense List */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search notes or members..." 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
                className="pl-10 h-11 border-none shadow-md bg-white rounded-xl"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="pl-10 pr-3 h-11 w-full sm:w-44 text-sm rounded-xl border-none bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              {filterDate && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setFilterDate('')}
                  className="h-11 w-11 bg-white shadow-md rounded-xl text-muted-foreground hover:text-destructive"
                >
                  <FilterX className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="bg-white/50 backdrop-blur-sm px-4 py-2 rounded-xl text-primary font-bold border border-white/20 shadow-sm whitespace-nowrap ml-auto">
              {filterDate || search ? 'Filtered Total: ' : 'Total Spent: '} ₹{filteredTotal.toLocaleString()}
            </div>
          </div>
        </div>

        <Card className="shadow-xl border-none">
          <CardContent className="p-0 overflow-hidden rounded-xl">
            <ScrollArea className="h-[600px] w-full">
              {filteredExpenses.length > 0 ? (
                <Table>
                  <TableHeader className="sticky top-0 bg-slate-50 z-10 shadow-sm">
                    <TableRow>
                      <TableHead>Date & Member</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredExpenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((e) => (
                      <TableRow key={e.id} className="group hover:bg-slate-50/50">
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="text-[10px] text-muted-foreground font-bold">{e.date}</span>
                            <span className="font-bold text-primary">{e.memberId}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-[11px] font-bold px-2 py-1 rounded bg-accent/20 text-primary border border-accent/20">
                            {e.category}
                          </span>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate text-sm">
                          {e.notes}
                        </TableCell>
                        <TableCell className="text-right font-bold text-red-600">₹{e.amount.toLocaleString()}</TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="opacity-0 group-hover:opacity-100 text-destructive h-8 w-8"
                            onClick={() => deleteExpense(e.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="py-32 flex flex-col items-center justify-center text-muted-foreground/40">
                  <ReceiptIndianRupee className="w-16 h-16 mb-4 opacity-20" />
                  <p className="text-lg font-medium">No expenses found</p>
                  {(search || filterDate) && (
                    <Button variant="link" onClick={() => { setSearch(''); setFilterDate(''); }} className="mt-2">
                      Clear all filters
                    </Button>
                  )}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function ExpensesPage() {
  return (
    <AppShell>
      <ExpensesContent />
    </AppShell>
  );
}
