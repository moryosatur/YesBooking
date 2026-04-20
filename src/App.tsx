/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Check, 
  Share2, 
  Link as LinkIcon, 
  RefreshCw, 
  Bell, 
  CalendarCheck, 
  HelpCircle, 
  Save, 
  Edit3, 
  UserCheck, 
  Camera, 
  Image as ImageIcon, 
  Sparkles, 
  Search, 
  Wallet, 
  Users, 
  Settings as SettingsIcon, 
  Scissors, 
  User, 
  LayoutDashboard,
  CircleCheck,
  ChevronRight,
  TrendingUp,
  CreditCard,
  Plus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Components ---

const TopAppBar = ({ onBack, title = "YesBooking" }: { onBack?: () => void; title?: string }) => (
  <header className="fixed top-0 w-full z-50 glass border-b border-surface-container-high/20">
    <div className="flex items-center justify-between px-6 py-4 w-full">
      <div className="flex items-center gap-4">
        {onBack && (
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-surface-container-high/40 ios-touch text-primary">
            <ArrowLeft size={24} />
          </button>
        )}
        <span className="text-xl font-bold tracking-tighter text-primary">{title}</span>
      </div>
      <div className="flex items-center gap-4">
        {/* Profile/Search can be context specific */}
      </div>
    </div>
  </header>
);

const BottomNavBar = ({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) => {
  const tabs = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'clients', icon: Users, label: 'Clients' },
    { id: 'bookings', icon: CalendarCheck, label: 'Bookings' },
    { id: 'settings', icon: SettingsIcon, label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full glass border-t border-surface-container-high/20 shadow-lg px-2 pt-2 pb-8 rounded-t-3xl z-50">
      <div className="flex justify-around items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                isActive ? 'text-primary' : 'text-on-surface-variant/60'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} fill={isActive ? "currentColor" : "none"} fillOpacity={0.1} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

const OnboardingBottomNav = ({ onNext }: { onNext: () => void }) => (
  <nav className="fixed bottom-0 left-0 w-full glass border-t border-surface-container-high/20 px-4 pt-2 pb-8 rounded-t-3xl z-50">
    <div className="flex justify-around items-center">
      <button className="flex flex-col items-center gap-1 p-3 text-on-surface-variant/60 hover:text-on-surface transition-colors">
        <HelpCircle size={24} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Help</span>
      </button>
      <button className="flex flex-col items-center gap-1 p-3 text-on-surface-variant/60 hover:text-on-surface transition-colors">
        <Save size={24} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Save</span>
      </button>
      <button 
        onClick={onNext}
        className="flex items-center gap-2 bg-primary-fixed text-on-primary-fixed px-8 py-3 rounded-2xl ios-touch shadow-lg shadow-primary/10"
      >
        <span className="text-sm font-bold uppercase tracking-wider">Next</span>
        <ArrowRight size={18} />
      </button>
    </div>
  </nav>
);

// --- Screens ---

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-surface flex flex-col items-center justify-center p-8 text-center"
    >
      <motion.div 
        initial={{ scale: 0.8, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-container rounded-[2rem] flex items-center justify-center shadow-2xl rotate-3 mb-8">
          <Calendar size={48} className="text-on-primary" fill="currentColor" fillOpacity={0.2} />
        </div>
        <h1 className="text-5xl font-black tracking-tighter text-primary mb-2">YesBooking</h1>
        <div className="space-y-1">
          <p className="text-xl font-medium text-on-surface-variant">Simple Booking for Your Business</p>
          <p className="text-sm text-outline italic">Booking Mudah untuk Usaha Anda</p>
        </div>
      </motion.div>
      <div className="absolute bottom-12 flex gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20"></span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
      </div>
      <footer className="absolute bottom-6">
        <p className="text-outline text-[10px] font-bold tracking-widest uppercase opacity-40">Powered by Curated Precision</p>
      </footer>
    </motion.div>
  );
};

const LanguageSelection = ({ onNext }: { onNext: () => void }) => (
  <div className="min-h-screen pt-24 pb-32 px-6 max-w-2xl mx-auto w-full">
    <div className="mb-12">
      <div className="flex justify-between items-end mb-3">
        <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant opacity-60">Step 1 of 8</span>
        <span className="text-[10px] font-bold text-primary tracking-widest uppercase">12% Complete</span>
      </div>
      <div className="h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "12.5%" }}
          className="h-full bg-primary"
        />
      </div>
    </div>

    <h2 className="text-4xl font-extrabold tracking-tight mb-2">Choose your language</h2>
    <p className="text-xl font-medium text-on-surface-variant mb-10">Pilih bahasa Anda</p>

    <div className="grid gap-4">
      <button className="flex flex-col p-6 rounded-3xl bg-surface-container-lowest ambient-shadow border-2 border-primary text-left ios-touch relative">
        <div className="flex justify-between items-start mb-8 w-full">
          <span className="text-4xl">🇺🇸</span>
          <div className="bg-primary p-1 rounded-full text-white">
            <Check size={16} strokeWidth={3} />
          </div>
        </div>
        <span className="text-lg font-bold">English</span>
        <span className="text-sm text-on-surface-variant">United States</span>
      </button>

      <button className="flex flex-col p-6 rounded-3xl bg-surface-container-lowest ambient-shadow border-2 border-transparent text-left ios-touch opacity-60">
        <div className="flex justify-between items-start mb-8 w-full">
          <span className="text-4xl">🇮🇩</span>
          <div className="w-6 h-6 rounded-full border-2 border-outline/20" />
        </div>
        <span className="text-lg font-bold">Bahasa Indonesia</span>
        <span className="text-sm text-on-surface-variant">Indonesia</span>
      </button>
    </div>

    <div className="mt-16 rounded-3xl overflow-hidden aspect-video relative opacity-20 contrast-75 saturate-50">
      <img 
        src="https://picsum.photos/seed/booking/800/600" 
        alt="Background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
    </div>
  </div>
);

const HowItWorks = ({ onNext }: { onNext: () => void }) => (
  <div className="min-h-screen pt-24 pb-32 px-6 max-w-5xl mx-auto w-full">
    <div className="mb-12">
      <div className="flex justify-between items-end mb-3">
        <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant opacity-60">Step 3 of 8</span>
        <span className="text-[10px] font-bold text-primary tracking-widest uppercase">37% Complete</span>
      </div>
      <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "37.5%" }}
          className="h-full bg-primary"
        />
      </div>
    </div>

    <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 leading-tight">Simple 3-step<br />booking system</h2>
    <p className="text-lg text-on-surface-variant mb-12 max-w-xl">Experience a high-end digital concierge designed for frictionless scheduling.</p>

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="bg-surface-container-lowest p-8 rounded-3xl ambient-shadow flex flex-col gap-8 ring-1 ring-on-surface/5">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-6xl font-black text-primary/10 block mb-2">01</span>
            <h3 className="text-2xl font-bold">Share link</h3>
            <p className="text-on-surface-variant mt-2 text-sm leading-relaxed">Distribute your personalized booking URL easily.</p>
          </div>
          <div className="bg-primary-fixed p-3 rounded-2xl">
            <Share2 size={24} className="text-on-primary-fixed" />
          </div>
        </div>
        <div className="bg-surface-container-low p-4 rounded-2xl border border-on-surface/5 flex items-center gap-3">
          <LinkIcon size={16} className="text-primary" />
          <span className="text-xs font-medium truncate flex-1">yesbooking.id/luxe-studio</span>
          <button className="bg-primary text-white px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider">Copy</button>
        </div>
      </div>

      <div className="bg-primary-container text-on-primary p-8 rounded-3xl shadow-xl shadow-primary/20 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-6xl font-black text-white/20 block mb-2">02</span>
            <h3 className="text-2xl font-bold">Customer books</h3>
            <p className="text-white/80 mt-2 text-sm leading-relaxed">Beautiful, responsive booking flow for your clients.</p>
          </div>
        </div>
        <div className="mt-8 bg-white/10 rounded-2xl p-4 border border-white/10 backdrop-blur-md">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2">
            <span>Tuesday, Oct 24</span>
            <span className="bg-white/20 px-2 rounded">Selected</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/20 py-2 text-center rounded-lg text-xs">09:00</div>
            <div className="bg-white text-primary font-bold py-2 text-center rounded-lg text-xs">10:30</div>
            <div className="bg-white/20 py-2 text-center rounded-lg text-xs">13:00</div>
          </div>
        </div>
      </div>

      <div className="md:col-span-2 lg:col-span-1 bg-surface-container-low p-8 rounded-3xl flex flex-col justify-between border border-on-surface/5">
        <div>
          <span className="text-6xl font-black text-on-surface/5 block mb-2">03</span>
          <h3 className="text-2xl font-bold">Manage schedule</h3>
          <p className="text-on-surface-variant mt-2 text-sm leading-relaxed">Automate reminders and track growth.</p>
        </div>
        <div className="mt-8 flex gap-4">
          <div className="flex items-center gap-2 text-primary">
            <RefreshCw size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest">Auto-Sync</span>
          </div>
          <div className="flex items-center gap-2 text-tertiary">
            <Bell size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest">Alerts</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Analytics = () => (
  <main className="pt-24 px-6 max-w-4xl mx-auto space-y-12">
    <section>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">Director Dashboard</p>
      <h2 className="text-5xl font-black tracking-tighter leading-tight">Performance Insights <span className="opacity-20 italic">Q4 2023</span></h2>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-surface-container-lowest p-8 rounded-3xl ambient-shadow flex flex-col justify-between border border-on-surface/5">
        <div className="flex justify-between items-start mb-8">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
            <Wallet size={24} />
          </div>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">+12.4%</span>
        </div>
        <div>
          <p className="text-on-surface-variant font-medium mb-1">Total Revenue</p>
          <h3 className="text-4xl font-bold tracking-tight">$124,592.00</h3>
        </div>
      </div>

      <div className="bg-on-surface text-surface p-8 rounded-3xl shadow-2xl flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-primary-fixed text-[10px] font-black uppercase tracking-[0.2em] mb-4">Top Performing Service</p>
          <h3 className="text-2xl font-bold mb-2">Executive Consultation</h3>
          <p className="text-surface/60 text-sm mb-6">42% of total revenue is generated through this service line.</p>
          <div className="flex -space-x-3">
            {[1, 2, 3].map(i => (
              <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-8 h-8 rounded-full border-2 border-on-surface" alt="User" />
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-on-surface bg-primary flex items-center justify-center text-[10px] font-bold">+12</div>
          </div>
        </div>
        <Sparkles size={120} className="absolute -right-8 -bottom-8 opacity-5 text-surface" />
      </div>

      <div className="md:col-span-2 bg-surface-container-low p-8 rounded-3xl border border-on-surface/5 flex items-center justify-between gap-8">
        <div className="max-w-[60%]">
          <h4 className="text-xl font-bold tracking-tight mb-2">Client Acquisition</h4>
          <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">You've gained 156 new clients this month, exceeding your target by 12%.</p>
          <button className="bg-primary text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest ios-touch">View Report</button>
        </div>
        <div className="flex-1 aspect-square max-w-[120px] relative flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-on-surface/5" />
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="251.2" strokeDashoffset="62.8" className="text-primary" />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-xl font-black">75%</span>
            <span className="text-[8px] font-black uppercase opacity-40">Target</span>
          </div>
        </div>
      </div>
    </div>
  </main>
);

const Clients = () => (
  <main className="pt-24 px-6 max-w-2xl mx-auto space-y-12">
    <section>
      <h2 className="text-3xl font-black tracking-tight">Clients</h2>
      <p className="text-on-surface-variant">Manage and view your professional network.</p>
    </section>

    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40" size={20} />
      <input className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary font-medium" placeholder="Search clients..." />
    </div>

    <div className="space-y-4">
      {[
        { name: 'Sarah Miller', email: 'sarah.m@design.com', initials: 'SM', color: 'bg-primary-fixed' },
        { name: 'Julian De Silva', phone: '+1 (555) 012-3456', initials: 'JD', color: 'bg-tertiary-fixed' },
        { name: 'Marcus Chen', email: 'm.chen@fintech.io', initials: 'MC', color: 'bg-surface-container-high', vip: true },
        { name: 'Elena Rodriguez', phone: '+1 (555) 987-6543', initials: 'ER', color: 'bg-primary-fixed-dim' },
      ].map((client, i) => (
        <motion.div key={i} whileTap={{ scale: 0.98 }} className="bg-surface-container-lowest p-4 rounded-3xl ambient-shadow flex items-center justify-between border border-on-surface/5">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl ${client.color} flex items-center justify-center font-black text-on-primary-fixed text-lg overflow-hidden`}>
              {client.initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold">{client.name}</h3>
                {client.vip && <span className="bg-primary/10 text-primary text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase">VIP</span>}
              </div>
              <p className="text-xs text-on-surface-variant">{client.email || client.phone}</p>
            </div>
          </div>
          <ChevronRight className="text-on-surface-variant/30" size={20} />
        </motion.div>
      ))}
    </div>
  </main>
);

const Settings = () => (
  <main className="pt-24 px-6 max-w-2xl mx-auto space-y-12">
    <section className="text-center">
      <div className="relative inline-block mb-6">
        <div className="w-32 h-32 rounded-[2.5rem] bg-surface-container-lowest ambient-shadow overflow-hidden p-2 border-4 border-white">
          <img src="https://picsum.photos/seed/luxe/200/200" alt="Brand" className="w-full h-full object-cover rounded-[1.8rem]" />
        </div>
        <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg ios-touch">
          <Edit3 size={18} />
        </button>
      </div>
      <h2 className="text-3xl font-black tracking-tight">Luxe Wellness Studio</h2>
      <p className="text-on-surface-variant font-medium">Premium Member • est. 2021</p>
    </section>

    <div className="space-y-8">
      <div>
        <h3 className="text-[10px] font-black tracking-[0.2em] uppercase opacity-40 px-4 mb-4">Business Operations</h3>
        <div className="bg-surface-container-lowest rounded-3xl ambient-shadow overflow-hidden border border-on-surface/5">
          {[
            { label: 'Business Information', icon: LayoutDashboard },
            { label: 'Notification Preferences', icon: Bell },
            { label: 'Payment Settings', icon: Wallet },
          ].map((item, i) => (
            <button key={i} className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors border-b border-on-surface/5 last:border-0 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
                  <item.icon size={20} />
                </div>
                <span className="font-bold">{item.label}</span>
              </div>
              <ChevronRight size={18} className="opacity-20" />
            </button>
          ))}
        </div>
      </div>

      <div className="pt-8 text-center space-y-4">
        <button className="text-error font-black uppercase tracking-widest text-xs ios-touch">Sign Out</button>
        <p className="text-[10px] font-black uppercase tracking-widest opacity-20">YesBooking v2.4.12 • Excellence</p>
      </div>
    </div>
  </main>
);

const FastBooking = () => (
  <div className="min-h-screen pt-24 pb-32 px-6 max-w-7xl mx-auto w-full">
    <div className="mb-12">
      <div className="flex justify-between items-end mb-4">
        <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant opacity-60">Step 4 of 8</span>
        <span className="text-[10px] font-bold text-primary tracking-widest uppercase">50% Complete</span>
      </div>
      <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: "50%" }} className="h-full bg-primary" />
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-7">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
          Let customers book in <span className="text-primary">seconds</span>
        </h2>
        <p className="text-xl text-on-surface-variant mb-10 max-w-xl leading-relaxed">
          Biarkan pelanggan booking dalam hitungan detik. One link to handle your entire schedule without the friction of app installations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest p-8 rounded-3xl ambient-shadow border border-on-surface/5">
            <div className="w-12 h-12 rounded-2xl bg-primary-fixed flex items-center justify-center mb-6 text-on-primary-fixed">
              <TrendingUp size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Fast booking</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">Reduced complexity means higher conversion. 3 taps is all they need.</p>
          </div>
          <div className="bg-surface-container-lowest p-8 rounded-3xl ambient-shadow border border-on-surface/5">
            <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed flex items-center justify-center mb-6 text-on-tertiary-fixed">
              <LayoutDashboard size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">No app install</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">Works perfectly in mobile browsers and social media in-app views.</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 relative">
        <div className="bg-surface-container-lowest rounded-[2.5rem] overflow-hidden border border-on-surface/10 ambient-shadow aspect-[4/5] flex flex-col p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center">
              <UserCheck size={20} className="text-on-primary-fixed" />
            </div>
            <div>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Live Preview</p>
              <p className="text-sm font-bold">Customer Viewport</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-12 w-full bg-surface-container-low rounded-xl animate-pulse"></div>
            <div className="h-32 w-full bg-surface-container-low rounded-2xl animate-pulse"></div>
            <div className="grid grid-cols-4 gap-2">
              <div className="h-10 bg-surface-container-low rounded-lg animate-pulse"></div>
              <div className="h-10 bg-primary-fixed rounded-lg animate-pulse"></div>
              <div className="h-10 bg-surface-container-low rounded-lg animate-pulse"></div>
              <div className="h-10 bg-surface-container-low rounded-lg animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const BusinessSetup = () => (
  <div className="min-h-screen pt-24 pb-32 px-6 max-w-2xl mx-auto w-full">
    <div className="mb-12">
      <div className="flex justify-between items-end mb-4 text-[10px] font-bold uppercase tracking-widest">
        <span className="text-on-surface-variant opacity-60">Step 5 of 8</span>
        <span className="text-primary">62% Complete</span>
      </div>
      <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: "62.5%" }} className="h-full bg-primary" />
      </div>
    </div>

    <h2 className="text-4xl font-extrabold tracking-tight mb-2">Set up your business</h2>
    <p className="text-lg text-on-surface-variant mb-10">Atur usaha Anda untuk memulai perjalanan booking digital.</p>

    <div className="space-y-6">
      <div className="bg-surface-container-lowest p-8 rounded-3xl ambient-shadow ring-1 ring-on-surface/5">
        <label className="block text-xs font-black uppercase tracking-widest text-on-surface mb-2">Business Name</label>
        <div className="relative">
          <input 
            className="w-full bg-surface-container-low border-none rounded-2xl px-6 py-4 text-on-surface font-semibold focus:ring-2 focus:ring-primary transition-all" 
            placeholder="e.g. Barber Jaya" 
            defaultValue="Barber Jaya"
          />
          <Edit3 className="absolute right-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
        </div>
        <p className="mt-4 text-sm text-on-surface-variant leading-relaxed">
          Nama ini akan terlihat oleh pelanggan Anda. Make sure it reflects your brand identity perfectly.
        </p>
      </div>

      <div className="bg-primary-fixed p-6 rounded-3xl flex items-center gap-4">
        <div className="w-12 h-12 bg-on-primary-fixed rounded-2xl flex items-center justify-center text-primary-fixed">
          <UserCheck size={24} />
        </div>
        <div>
          <h3 className="font-bold text-on-primary-fixed">Trust Matters</h3>
          <p className="text-xs text-on-primary-fixed/60 leading-tight">Verified business names increase booking conversion by 24%.</p>
        </div>
      </div>
    </div>
  </div>
);

const WorkingHours = ({ onFinish }: { onFinish: () => void }) => (
  <div className="min-h-screen pt-24 pb-32 px-6 max-w-2xl mx-auto w-full">
    <div className="mb-12">
      <div className="flex justify-between items-end mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1 block">Step 6 of 8</span>
          <h2 className="text-3xl font-extrabold tracking-tight">Set your working hours</h2>
          <p className="text-on-surface-variant">Atur jam operasional</p>
        </div>
        <span className="text-2xl font-black text-primary/10">75%</span>
      </div>
      <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: "75%" }} className="h-full bg-primary" />
      </div>
    </div>

    <div className="space-y-8">
      <section className="bg-surface-container-lowest rounded-3xl p-8 ambient-shadow">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary">
            <RefreshCw size={24} />
          </div>
          <h2 className="text-lg font-bold tracking-tight">Standard Daily Window</h2>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Open</label>
            <div className="bg-surface-container-low px-4 py-3 rounded-2xl font-bold">09:00 AM</div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Close</label>
            <div className="bg-surface-container-low px-4 py-3 rounded-2xl font-bold">05:00 PM</div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-surface-container-lowest rounded-3xl p-8 ambient-shadow">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-6">Slot duration</h3>
          <div className="flex gap-3">
            <button className="px-6 py-3 rounded-2xl bg-primary text-white font-bold text-sm">30 min</button>
            <button className="px-6 py-3 rounded-2xl bg-surface-container-low font-bold text-sm">60 min</button>
            <button className="px-6 py-3 rounded-2xl bg-surface-container-low font-bold text-sm">Custom</button>
          </div>
        </div>
        <div className="bg-primary/5 rounded-3xl p-6 flex flex-col justify-center gap-3">
          <Sparkles className="text-primary" size={24} />
          <p className="text-xs font-medium text-on-surface-variant">30-minute intervals are recommended for barbers.</p>
        </div>
      </section>
    </div>

    <div className="fixed bottom-32 right-6">
      <button 
        onClick={onFinish}
        className="flex items-center gap-3 bg-gradient-to-br from-primary to-primary-container text-white px-8 py-4 rounded-3xl shadow-2xl ios-touch"
      >
        <span className="font-bold tracking-tight">Finish Setup</span>
        <CircleCheck size={24} />
      </button>
    </div>
  </div>
);

const SetupSuccess = ({ onDashboard }: { onDashboard: () => void }) => (
  <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="p-12 bg-surface-container-lowest rounded-[3rem] ambient-shadow border border-on-surface/5 max-w-md w-full"
    >
      <div className="w-24 h-24 bg-primary text-on-primary rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary/20">
        <Check size={48} strokeWidth={3} />
      </div>
      <h2 className="text-5xl font-black tracking-tighter text-on-surface mb-2">You're ready!</h2>
      <p className="text-2xl font-bold text-primary-container mb-6">Siap digunakan!</p>
      <p className="text-on-surface-variant mb-10 leading-relaxed">Start managing your bookings now. Your professional digital concierge is live.</p>
      
      <button 
        onClick={onDashboard}
        className="w-full bg-primary text-on-primary py-5 rounded-2xl font-black text-lg tracking-tight shadow-xl shadow-primary/20 ios-touch mb-4"
      >
        Enter Dashboard
      </button>
      <button className="w-full py-4 text-primary font-bold">Share Link</button>
    </motion.div>
  </div>
);

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <main className="pt-24 px-6 max-w-2xl mx-auto space-y-12">
            <section>
              <h2 className="text-3xl font-black tracking-tight text-on-surface">Management</h2>
              <p className="text-on-surface-variant">Good morning, Director. Here is your overview.</p>
            </section>

            <section className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar">
              <motion.div whileHover={{ y: -4 }} className="min-w-[140px] flex-1 bg-surface-container-lowest p-5 rounded-3xl shadow-sm border border-on-surface/5">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
                  <CalendarCheck size={24} />
                </div>
                <div className="text-3xl font-bold">3</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Bookings Today</div>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} className="min-w-[140px] flex-1 bg-primary text-on-primary p-5 rounded-3xl shadow-xl shadow-primary/20 bg-gradient-to-br from-primary to-primary-container">
                <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                  <RefreshCw size={24} />
                </div>
                <div className="text-3xl font-bold">14:00</div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Next Appointment</div>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} className="min-w-[140px] flex-1 bg-surface-container-lowest p-5 rounded-3xl shadow-sm border border-on-surface/5">
                <div className="w-10 h-10 bg-tertiary/10 text-tertiary rounded-2xl flex items-center justify-center mb-4">
                  <Wallet size={24} />
                </div>
                <div className="text-3xl font-bold">450k</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Revenue</div>
              </motion.div>
            </section>

            <section className="space-y-4">
              <div className="flex justify-between items-center bg-surface-container-low p-2 rounded-3xl">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                  <div key={day} className={`flex flex-col items-center p-3 rounded-2xl w-full ${i === 2 ? 'bg-primary text-white shadow-lg' : ''}`}>
                    <span className="text-[10px] font-bold uppercase opacity-60">{day}</span>
                    <span className="text-sm font-bold">{23 + i}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex justify-between items-center px-2">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant/60">Schedule (3)</h3>
                <button className="text-primary text-xs font-bold flex items-center gap-1">
                  See All <ChevronRight size={14} />
                </button>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Andi Pratama', time: '14:00 - 14:30', service: 'Haircut & Wash', status: 'Confirmed', color: 'green' },
                  { name: 'Siti Aminah', time: '15:30 - 16:30', service: 'Facial Spa', status: 'Pending', color: 'orange' },
                  { name: 'Budi Santoso', time: '17:00 - 17:30', service: 'Grooming', status: 'Confirmed', color: 'green' },
                ].map((booking, i) => (
                  <motion.div key={i} whileTap={{ scale: 0.98 }} className="bg-surface-container-lowest p-4 rounded-3xl ambient-shadow flex items-center justify-between border border-on-surface/5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-surface-container-low overflow-hidden">
                        <img src={`https://picsum.photos/seed/${booking.name}/100/100`} alt={booking.name} referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h4 className="font-bold">{booking.name}</h4>
                        <p className="text-xs text-on-surface-variant flex items-center gap-1">
                          <Scissors size={12} /> {booking.service}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-primary">{booking.time}</div>
                      <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        booking.color === 'green' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <div className="flex flex-col items-center justify-center py-8 opacity-20 gap-3">
              <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center">
                <Calendar size={32} />
              </div>
              <p className="text-sm font-bold tracking-tight">No more bookings for today</p>
            </div>
          </main>
        );
      case 'clients':
        return <Clients />;
      case 'bookings':
        return <Analytics />; // Booking tab showing analytics as mock
      case 'settings':
        return <Settings />;
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen bg-surface pb-32">
      <header className="fixed top-0 w-full z-50 glass border-b border-surface-container-high/20 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="https://picsum.photos/seed/director/100/100" alt="Director" className="w-10 h-10 rounded-full border border-primary/10" referrerPolicy="no-referrer" />
          <h1 className="text-xl font-bold tracking-tighter text-primary">YesBooking</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-surface-container-low ios-touch">
          <Search className="text-primary" size={24} />
        </button>
      </header>

      {renderTab()}

      {activeTab === 'dashboard' && (
        <div className="fixed bottom-32 right-6 z-40">
          <button className="w-14 h-14 bg-primary text-on-primary rounded-3xl shadow-2xl flex items-center justify-center ios-touch shadow-primary/20">
            <Plus size={32} />
          </button>
        </div>
      )}

      <BottomNavBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<string>("splash");

  const renderScreen = () => {
    switch (screen) {
      case "splash":
        return <SplashScreen onFinish={() => setScreen("language")} />;
      case "language":
        return <LanguageSelection onNext={() => setScreen("how-it-works")} />;
      case "how-it-works":
        return <HowItWorks onNext={() => setScreen("fast-booking")} />;
      case "fast-booking":
        return <FastBooking onNext={() => setScreen("business-setup")} />;
      case "business-setup":
        return <BusinessSetup onNext={() => setScreen("working-hours")} />;
      case "working-hours":
        return <WorkingHours onFinish={() => setScreen("success")} />;
      case "success":
        return <SetupSuccess onDashboard={() => setScreen("dashboard-view")} />;
      case "dashboard-view":
        return <Dashboard />;
      default:
        return <SplashScreen onFinish={() => setScreen("language")} />;
    }
  };

  const navTitles: Record<string, string> = {
    "language": "YesBooking",
    "how-it-works": "How It Works",
    "fast-booking": "Core Feature",
    "business-setup": "Business Setup",
    "working-hours": "Working Hours",
  };

  return (
    <div className="relative font-sans antialiased text-on-surface selection:bg-primary/10">
      <AnimatePresence mode="wait">
        <motion.div
           key={screen}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           exit={{ opacity: 0, x: -20 }}
           transition={{ duration: 0.3 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {/* Onboarding Navigation (Visible during onboarding) */}
      {(Object.keys(navTitles).includes(screen)) && (
        <TopAppBar title={navTitles[screen]} onBack={() => {
          const order = ["language", "how-it-works", "fast-booking", "business-setup", "working-hours"];
          const currentIdx = order.indexOf(screen);
          if (currentIdx > 0) setScreen(order[currentIdx - 1]);
        }} />
      )}
      
      {(Object.keys(navTitles).includes(screen)) && (
        <OnboardingBottomNav onNext={() => {
          const order = ["language", "how-it-works", "fast-booking", "business-setup", "working-works", "success"];
          // Note: "working-works" was a typo in previous thought but I'll fix it to "working-hours"
          const orderFixed = ["language", "how-it-works", "fast-booking", "business-setup", "working-hours", "success"];
          const currentIdx = orderFixed.indexOf(screen);
          if (currentIdx < orderFixed.length - 1) setScreen(orderFixed[currentIdx + 1]);
        }} />
      )}
    </div>
  );
}
