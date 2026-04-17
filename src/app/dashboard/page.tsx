
"use client";

import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { FinanceProvider, useFinance } from '@/hooks/use-finance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ReceiptIndianRupee, 
  Users,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3
} from 'lucide-react';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, PieChart, Pie, Cell } from 'recharts';

const memberChartConfig = {
  allocated: {
    label: "Allocated",
    color: "hsl(var(--primary))",
  },
  spent: {
    label: "Spent",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig;

const categoryChartConfig = {
  value: {
    label: "Amount",
  },
} satisfies ChartConfig;

function DashboardContent() {
  const { totalIncome, totalSpent, totalRemaining, memberSummaries, expenses } = useFinance();

  // Prepare data for Spending by Category
  const categoryData = expenses.reduce((acc: any[], curr) => {
    const existing = acc.find(a => a.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, []);

  const COLORS = ['#336699', '#26D9D9', '#2ECC71', '#F1C40F', '#E74C3C', '#9B59B6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Income" 
          amount={totalIncome} 
          icon={Wallet} 
          color="bg-blue-50 text-blue-600"
          trend="Total received from chamber"
        />
        <MetricCard 
          title="Total Expenses" 
          amount={totalSpent} 
          icon={ReceiptIndianRupee} 
          color="bg-red-50 text-red-600"
          trend="Spent across all members"
          isNegative
        />
        <MetricCard 
          title="Current Balance" 
          amount={totalRemaining} 
          icon={TrendingUp} 
          color="bg-green-50 text-green-600"
          trend="Remaining chamber funds"
        />
        <MetricCard 
          title="Active Members" 
          amount={memberSummaries.length} 
          icon={Users} 
          color="bg-purple-50 text-purple-600"
          trend="GKT, SYT, GM, YKT"
          noCurrency
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending by Member Chart */}
        <Card className="lg:col-span-2 shadow-xl border-none">
          <CardHeader>
            <CardTitle className="text-xl font-headline font-bold flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-primary" />
              Member Spending Comparison
            </CardTitle>
            <CardDescription>Visualizing how much each member has spent vs their allocation.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ChartContainer config={memberChartConfig}>
                <BarChart data={memberSummaries}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="allocated" fill="var(--color-allocated)" radius={[4, 4, 0, 0]} name="Allocated" />
                  <Bar dataKey="spent" fill="var(--color-spent)" radius={[4, 4, 0, 0]} name="Spent" />
                </BarChart>
              </ChartContainer>
            </div>
          </CardContent>
        </Card>

        {/* Categories Pie Chart */}
        <Card className="shadow-xl border-none">
          <CardHeader>
            <CardTitle className="text-xl font-headline font-bold flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-secondary" />
              Top Categories
            </CardTitle>
            <CardDescription>Breakdown of all chamber expenses.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            {categoryData.length > 0 ? (
              <>
                <div className="h-[250px] w-full">
                  <ChartContainer config={categoryChartConfig}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ChartContainer>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 w-full">
                  {categoryData.slice(0, 4).map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-2 text-xs">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      <span className="truncate">{entry.name}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm italic">
                No expense data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Member Details Cards */}
      <h3 className="text-2xl font-headline font-bold text-primary mt-12 mb-6">Member Financial Status</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {memberSummaries.map((member) => (
          <Card key={member.id} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow group">
            <div className="h-1 w-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="bg-primary/10 p-2 rounded-lg text-primary font-bold text-lg w-12 h-12 flex items-center justify-center">
                  {member.id}
                </div>
                <div className="text-right">
                  <span className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Balance</span>
                  <p className={`text-lg font-bold ${member.balance < 0 ? 'text-destructive' : 'text-green-600'}`}>
                    ₹{member.balance.toLocaleString()}
                  </p>
                </div>
              </div>
              <CardTitle className="mt-4 text-xl">{member.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Received</span>
                  <span className="font-semibold text-blue-600">₹{member.allocated.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Spent</span>
                  <span className="font-semibold text-red-600">₹{member.spent.toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t">
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-secondary transition-all duration-1000" 
                      style={{ width: `${Math.min(100, (member.spent / (member.allocated || 1)) * 100)}%` }} 
                    />
                  </div>
                  <p className="text-[10px] mt-1 text-right text-muted-foreground">
                    {Math.round((member.spent / (member.allocated || 1)) * 100)}% of budget used
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function MetricCard({ title, amount, icon: Icon, color, trend, noCurrency = false, isNegative = false }: any) {
  return (
    <Card className="border-none shadow-lg overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
        <Icon className="w-20 h-20" />
      </div>
      <CardHeader className="pb-2 relative">
        <div className="flex items-center gap-3">
          <div className={`${color} p-2 rounded-lg`}>
            <Icon className="w-5 h-5" />
          </div>
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex flex-col">
          <span className="text-3xl font-headline font-bold text-primary">
            {!noCurrency && '₹'}{amount.toLocaleString()}
          </span>
          <div className="flex items-center gap-1 mt-1">
            {isNegative ? <ArrowDownRight className="w-4 h-4 text-destructive" /> : <ArrowUpRight className="w-4 h-4 text-green-600" />}
            <span className="text-xs font-medium text-muted-foreground">{trend}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <FinanceProvider>
      <AppShell>
        <DashboardContent />
      </AppShell>
    </FinanceProvider>
  );
}
