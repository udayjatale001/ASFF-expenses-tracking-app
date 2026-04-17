
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Wallet, 
  Users, 
  ReceiptIndianRupee, 
  BarChart3, 
  ChevronRight,
  TrendingUp,
  Snowflake,
  Info
} from 'lucide-react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarInset, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider, 
  SidebarTrigger 
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';

const NAV_ITEMS = [
  { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { title: 'Income Entry', href: '/income', icon: Wallet },
  { title: 'Members', href: '/members', icon: Users },
  { title: 'Expenses', href: '/expenses', icon: ReceiptIndianRupee },
  { title: 'Reports', href: '/reports', icon: BarChart3 },
  { title: 'About', href: '/about', icon: Info },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch by only rendering shell after mount
  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Snowflake className="w-8 h-8 text-primary animate-pulse" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-6">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl shadow-lg">
              <Snowflake className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-headline font-bold text-white tracking-tight">ChamberFlow</h1>
              <p className="text-[10px] text-white/60 uppercase tracking-widest font-semibold">Finance Manager</p>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-white/50 px-4">Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="px-2 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={isActive} className="transition-all duration-300">
                        <Link href={item.href} className="flex items-center gap-3 py-6">
                          <item.icon className={`w-5 h-5 ${isActive ? 'text-secondary' : 'text-white/70'}`} />
                          <span className="font-medium text-base">{item.title}</span>
                          {isActive && <ChevronRight className="ml-auto w-4 h-4 text-secondary" />}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-6">
          <div className="bg-sidebar-accent/50 rounded-2xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-secondary" />
              <span className="text-xs font-semibold text-white/80">Active Season</span>
            </div>
            <p className="text-[10px] text-white/50 leading-relaxed">
              Monitoring Anand Sagar Cooling & Ripening Chamber expenses.
            </p>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-white/80 backdrop-blur-md px-6 shadow-sm no-print">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="-ml-1 text-primary" />
            <Separator orientation="vertical" className="h-4" />
            <h2 className="font-headline font-semibold text-primary">
              {NAV_ITEMS.find(item => item.href === pathname)?.title || 'ChamberFlow'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-bold text-primary">Admin Panel</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Manager Mode</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold text-primary shadow-inner">
              AS
            </div>
          </div>
        </header>
        <main className="p-4 md:p-8 max-w-[1600px] mx-auto w-full">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
