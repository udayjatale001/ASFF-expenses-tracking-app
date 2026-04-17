
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type MemberId = 'GKT' | 'SYT' | 'GM' | 'YKT';

export interface Income {
  id: string;
  date: string;
  amount: number;
  traderName: string;
  description: string;
}

export interface Allocation {
  id: string;
  date: string;
  amount: number;
  memberId: Exclude<MemberId, 'GM'>;
  description: string;
}

export interface Expense {
  id: string;
  memberId: MemberId;
  category: string;
  amount: number;
  date: string;
  notes: string;
}

export interface MemberSummary {
  id: MemberId;
  name: string;
  allocated: number; // For GM, this is (Total Income - Distributed). For others, it's (Received from GM).
  spent: number;
  balance: number;
}

interface FinanceContextType {
  incomes: Income[];
  allocations: Allocation[];
  expenses: Expense[];
  addIncome: (income: Omit<Income, 'id'>) => void;
  addAllocation: (allocation: Omit<Allocation, 'id'>) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteIncome: (id: string) => void;
  deleteAllocation: (id: string) => void;
  deleteExpense: (id: string) => void;
  totalIncome: number; // Total from Traders
  totalDistributedByGM: number; // Total GM gave to others
  totalSpent: number; // Total spent by everyone
  totalRemaining: number; // Overall Chamber Balance
  memberSummaries: MemberSummary[];
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const MEMBERS: { id: MemberId; name: string }[] = [
  { id: 'GM', name: 'GM (Manager)' },
  { id: 'GKT', name: 'GKT' },
  { id: 'SYT', name: 'SYT' },
  { id: 'YKT', name: 'YKT' },
];

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [allocations, setAllocations] = useState<Allocation[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    const storedIncomes = localStorage.getItem('chamber_incomes_v2');
    const storedAllocations = localStorage.getItem('chamber_allocations_v2');
    const storedExpenses = localStorage.getItem('chamber_expenses_v2');

    if (storedIncomes) setIncomes(JSON.parse(storedIncomes));
    if (storedAllocations) setAllocations(JSON.parse(storedAllocations));
    if (storedExpenses) setExpenses(JSON.parse(storedExpenses));
  }, []);

  useEffect(() => {
    localStorage.setItem('chamber_incomes_v2', JSON.stringify(incomes));
    localStorage.setItem('chamber_allocations_v2', JSON.stringify(allocations));
    localStorage.setItem('chamber_expenses_v2', JSON.stringify(expenses));
  }, [incomes, allocations, expenses]);

  const addIncome = (income: Omit<Income, 'id'>) => {
    setIncomes([...incomes, { ...income, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const addAllocation = (allocation: Omit<Allocation, 'id'>) => {
    setAllocations([...allocations, { ...allocation, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setExpenses([...expenses, { ...expense, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const deleteIncome = (id: string) => setIncomes(incomes.filter(i => i.id !== id));
  const deleteAllocation = (id: string) => setAllocations(allocations.filter(a => a.id !== id));
  const deleteExpense = (id: string) => setExpenses(expenses.filter(e => e.id !== id));

  const totalIncome = incomes.reduce((acc, curr) => acc + curr.amount, 0);
  const totalDistributedByGM = allocations.reduce((acc, curr) => acc + curr.amount, 0);
  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalRemaining = totalIncome - totalSpent;

  const memberSummaries = MEMBERS.map(member => {
    let allocated = 0;
    if (member.id === 'GM') {
      // GM's personal pot is everything he didn't give away
      allocated = totalIncome - totalDistributedByGM;
    } else {
      // Others' pots are what GM gave them
      allocated = allocations
        .filter(a => a.memberId === member.id)
        .reduce((acc, curr) => acc + curr.amount, 0);
    }

    const spent = expenses
      .filter(e => e.memberId === member.id)
      .reduce((acc, curr) => acc + curr.amount, 0);

    return {
      id: member.id,
      name: member.name,
      allocated,
      spent,
      balance: allocated - spent,
    };
  });

  return (
    <FinanceContext.Provider value={{
      incomes, allocations, expenses,
      addIncome, addAllocation, addExpense,
      deleteIncome, deleteAllocation, deleteExpense,
      totalIncome, totalDistributedByGM, totalSpent, totalRemaining,
      memberSummaries
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
