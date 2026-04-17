
"use client";

import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Info, 
  CheckCircle, 
  Target, 
  Phone, 
  Mail, 
  Code, 
  Snowflake, 
  ShieldCheck, 
  Zap, 
  PieChart, 
  Printer, 
  Users,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-12 pb-12">
        {/* Hero Section */}
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-xl mb-4">
            <Snowflake className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">
            Anand Sagar Cooling & Ripening Chamber
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A specialized financial ecosystem designed for transparency, accuracy, and professional management.
          </p>
        </div>

        {/* Introduction */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold text-primary flex items-center gap-2">
              <Info className="w-6 h-6 text-secondary" />
              App Introduction
            </h2>
            <div className="space-y-3 text-muted-foreground leading-relaxed">
              <p>
                This application is meticulously designed to manage and track all financial activities of the Anand Sagar Cooling & Ripening Chamber.
              </p>
              <p>
                It ensures a seamless and transparent flow of money, starting from collections received by the **GM (General Manager)** from various traders (Vyapari), and following its distribution to key team members: **SYT, GKT, and YKT**.
              </p>
              <p>
                By digitizing the "hisaab" process, we provide a central source of truth for expenses, balances, and overall chamber performance.
              </p>
            </div>
          </div>
          <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10 relative overflow-hidden group">
            <Zap className="absolute -right-4 -bottom-4 w-32 h-32 text-primary/5 group-hover:scale-110 transition-transform duration-500" />
            <div className="relative z-10 space-y-4">
              <h3 className="text-lg font-bold text-primary">Why Digitization?</h3>
              <p className="text-sm italic">"In a high-turnover business like ripening chambers, every rupee counts. Our system replaces messy notebooks with clear, instant analytics."</p>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-white rounded-full text-[10px] font-bold text-primary shadow-sm">TRANSPARENCY</span>
                <span className="px-3 py-1 bg-white rounded-full text-[10px] font-bold text-primary shadow-sm">SPEED</span>
                <span className="px-3 py-1 bg-white rounded-full text-[10px] font-bold text-primary shadow-sm">ACCURACY</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Purpose */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-none shadow-xl bg-white overflow-hidden">
            <CardHeader className="bg-slate-50 border-b pb-6">
              <CardTitle className="text-xl font-headline font-bold flex items-center gap-2">
                <Zap className="w-5 h-5 text-secondary" />
                Key Features
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-4">
                <FeatureItem icon={Zap} text="Real-time expense tracking for all members" />
                <FeatureItem icon={Users} text="Automated member-wise balance management" />
                <FeatureItem icon={ShieldCheck} text="GM-based centralized money control" />
                <FeatureItem icon={PieChart} text="Smart dashboard with visual analytics" />
                <FeatureItem icon={Printer} text="Professional printable financial reports" />
              </ul>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-white overflow-hidden">
            <CardHeader className="bg-slate-50 border-b pb-6">
              <CardTitle className="text-xl font-headline font-bold flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Our Purpose
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-4">
                <FeatureItem icon={CheckCircle} text="Maintain 100% accurate financial records" />
                <FeatureItem icon={CheckCircle} text="Provide clear and professional 'Hisaab'" />
                <FeatureItem icon={CheckCircle} text="Reduce human error in manual calculations" />
                <FeatureItem icon={CheckCircle} text="Foster trust and transparency among team" />
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Developer Highlight Section */}
        <Card className="border-none shadow-2xl bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-20 -mb-20 blur-3xl"></div>
          
          <CardContent className="p-10 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1 text-center md:text-left space-y-6">
                <div>
                  <span className="text-secondary font-bold tracking-[0.2em] text-xs uppercase">Project Architect</span>
                  <h2 className="text-4xl font-headline font-bold mt-2">UDAY JATALE</h2>
                </div>
                <p className="text-white/80 leading-relaxed text-lg italic">
                  "Building robust digital solutions to simplify complex business operations. My goal is to create tools that empower managers and entrepreneurs."
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <Button variant="secondary" className="gap-2 font-bold" asChild>
                    <a href="mailto:udayjatale026@gmail.com">
                      <Mail className="w-4 h-4" /> Email Me
                    </a>
                  </Button>
                  <Button variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white gap-2 font-bold" asChild>
                    <a href="tel:7247089447">
                      <Phone className="w-4 h-4" /> Call Now
                    </a>
                  </Button>
                </div>
              </div>
              
              <div className="w-full md:w-auto">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 space-y-4 w-full md:w-80">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <Code className="w-6 h-6 text-secondary" />
                    <span className="font-bold">Contact Details</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white/50 uppercase font-bold">Email</span>
                      <span className="text-sm font-medium">udayjatale026@gmail.com</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white/50 uppercase font-bold">Phone</span>
                      <span className="text-sm font-medium">+91 7247089447</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white/50 uppercase font-bold">Location</span>
                      <span className="text-sm font-medium">Available for Global Remote Work</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Button variant="ghost" className="w-full text-secondary hover:text-secondary hover:bg-white/5 gap-2 group" asChild>
                      <a href="https://wa.me/917247089447" target="_blank">
                        Connect on WhatsApp <ExternalLink className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* App Version Info */}
        <div className="text-center">
          <p className="text-muted-foreground text-[10px] uppercase tracking-widest font-bold">
            ChamberFlow v2.0 • Optimized for Business Success
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function FeatureItem({ icon: Icon, text }: { icon: any, text: string }) {
  return (
    <li className="flex items-start gap-3 group">
      <div className="mt-1 p-1 rounded-md bg-slate-50 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        <Icon className="w-4 h-4" />
      </div>
      <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{text}</span>
    </li>
  );
}
