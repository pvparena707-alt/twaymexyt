import React, { useState, useEffect } from 'react';
import { Youtube, Users, Video, Eye, Calendar, MapPin, ExternalLink, Sparkles, CheckCircle2, Trophy, Clock, Flame, Award, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardProps {
  onSubscribeToggle: (isSubbed: boolean) => void;
  isSubbed: boolean;
  subCount: number;
}

export default function Dashboard({ onSubscribeToggle, isSubbed, subCount }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'milestones' | 'schedule'>('info');
  const [clickCount, setClickCount] = useState(0);
  const [streakDays, setStreakDays] = useState(5);
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 12, minutes: 45, seconds: 30 });

  // Countdown timer to the next weekend tutorial
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        } else {
          return { days: 6, hours: 23, minutes: 59, seconds: 59 }; // Reset weekly
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const goals = [
    { target: 500, done: subCount >= 500 },
    { target: 1000, done: subCount >= 1000 },
    { target: 2500, done: subCount >= 2500 },
    { target: 3000, done: subCount >= 3000 },
  ];

  const handleSubClick = () => {
    onSubscribeToggle(!isSubbed);
    if (!isSubbed) {
      setClickCount(prev => prev + 1);
    }
  };

  return (
    <div className="space-y-8" id="dashboard-container">
      {/* Hero Banner Area */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 sm:p-8 backdrop-blur-md" id="hero-banner">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-red-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />
        
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              Weekend Tutorials Drop Soon!
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white font-sans" id="channel-title">
              twaymex<span className="text-red-500 font-bold">YT</span>
            </h1>
            
            <p className="max-w-xl text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
              Welcome to my YouTube channel! I'm a <span className="text-blue-400 font-semibold">Bloxd.io YouTuber</span> posting premium quality tutorials, guides, and gameplay edits. Subscribe to level up your voxel fighting skills!
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <a 
                href="https://www.youtube.com/@twaymexYT" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Youtube size={18} />
                Visit YouTube Channel
                <ExternalLink size={14} />
              </a>
              <a 
                href="https://discord.gg/jeZjeTze6" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/50 px-5 py-2.5 text-sm font-bold text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              >
                Join Discord
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* ASCII SUBSCRIBE art display with retro scanlines */}
          <div className="relative flex flex-col items-center justify-center rounded-xl border border-zinc-800/80 bg-black/40 p-5 font-mono shadow-inner w-full md:w-auto" id="ascii-box">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/5 to-transparent pointer-events-none" />
            <div className="text-[10px] sm:text-xs text-red-500 font-black tracking-widest text-center leading-none select-none mb-4 animate-pulse">
              <pre className="text-left font-mono">
{`╔═╦╗╔╦╗╔═╦═╦╦╦╦╗╔═╗
║╚╣║║║╚╣╚╣╔╣╔╣║╚╣═╣
╠╗║╚╝║║╠╗║╚╣║║║║║═╣
╚═╩══╩═╩═╩═╩╝╚╩═╩═╝`}
              </pre>
            </div>
            
            <button
              onClick={handleSubClick}
              className={`w-full py-3 rounded-lg text-center font-bold tracking-wider text-sm uppercase transition-all duration-300 ${
                isSubbed 
                  ? 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 cursor-pointer'
                  : 'bg-red-600 text-white hover:bg-red-500 shadow-md shadow-red-900/30 hover:shadow-red-900/50 cursor-pointer scale-100 hover:scale-105'
              }`}
            >
              {isSubbed ? (
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  Subscribed!
                </span>
              ) : (
                <span className="flex items-center justify-center gap-1.5">
                  <Bell size={16} className="animate-bounce" />
                  Subscribe to Channel
                </span>
              )}
            </button>
            <p className="mt-2 text-[10px] text-zinc-500 text-center">
              {isSubbed ? "Thanks! You are helping me reach 100k views!" : "Help me reach 500 subscribers!"}
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Key Channel Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="stats-grid">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 text-zinc-800 group-hover:text-red-500/20 transition-colors">
            <Users size={40} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Subscribers</p>
          <p className="text-3xl font-black text-white mt-1">
            {subCount.toLocaleString()}
          </p>
          <div className="mt-2 flex items-center gap-1 text-xs text-zinc-500">
            <span className="text-emerald-400 font-medium">+{(subCount - 151)} subbed</span> from this applet
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 text-zinc-800 group-hover:text-blue-500/20 transition-colors">
            <Video size={40} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Videos</p>
          <p className="text-3xl font-black text-white mt-1">60</p>
          <div className="mt-2 flex items-center gap-1 text-xs text-zinc-500">
            <span className="text-blue-400 font-medium">Weekly uploads</span> on Weekends
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 text-zinc-800 group-hover:text-amber-500/20 transition-colors">
            <Eye size={40} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Total Views</p>
          <p className="text-3xl font-black text-white mt-1">
            {(88511 + (clickCount * 12)).toLocaleString()}
          </p>
          <div className="mt-2 flex items-center gap-1 text-xs text-zinc-500">
            Target: <span className="text-amber-400 font-medium">100k views 🚀</span>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 text-zinc-800 group-hover:text-purple-500/20 transition-colors">
            <Flame size={40} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Active Streak</p>
          <p className="text-3xl font-black text-white mt-1">{streakDays} Days</p>
          <div className="mt-2 flex items-center gap-1 text-xs text-zinc-500">
            Active since <span className="text-purple-400 font-medium">August 30, 2025</span>
          </div>
        </div>
      </div>

      {/* Main interactive Tab Board */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/20" id="tabs-section">
        <div className="flex border-b border-zinc-800 p-1">
          <button
            onClick={() => setActiveTab('info')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
              activeTab === 'info' 
                ? 'bg-zinc-800 text-white shadow-sm' 
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Channel Mission
          </button>
          <button
            onClick={() => setActiveTab('milestones')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
              activeTab === 'milestones' 
                ? 'bg-zinc-800 text-white shadow-sm' 
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Sub Goals & Milestone Track
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
              activeTab === 'schedule' 
                ? 'bg-zinc-800 text-white shadow-sm' 
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Weekend Release Timer
          </button>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === 'info' && (
              <motion.div
                key="info-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-lg font-black text-white">
                  <Sparkles size={20} className="text-red-500" />
                  Quality › Quantity
                </div>
                <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
                  On this Channel, you can watch my HIGH-Quality Videos! I really appreciate every single view, subscription, and like on my videos. Each video takes hours of scripting, planning, in-game recording, and professional rendering. 
                </p>
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <MapPin size={16} className="text-blue-400" />
                      Location Focus
                    </div>
                    <p className="text-xs text-zinc-400">United States — targeting local and global Bloxd io fans who want professional gameplay insights.</p>
                  </div>
                  <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <Clock size={16} className="text-amber-400" />
                      Upload Schedule
                    </div>
                    <p className="text-xs text-zinc-400">Tutorial Videos release every Saturday and Sunday. Catch the livestream notifications on Discord!</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'milestones' && (
              <motion.div
                key="milestones-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-lg font-black text-white">
                    <Trophy size={20} className="text-amber-500" />
                    Road to 100k Views & 3k Subs
                  </div>
                  <span className="text-xs font-mono px-2 py-1 rounded bg-zinc-800 text-zinc-400">
                    Current: {subCount} Subs
                  </span>
                </div>

                <div className="space-y-4">
                  {goals.map((g, idx) => {
                    const percent = Math.min(100, (subCount / g.target) * 100);
                    return (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between items-center text-sm font-semibold">
                          <span className={`${g.done ? 'text-emerald-400' : 'text-zinc-300'} flex items-center gap-2`}>
                            {g.done ? <CheckCircle2 size={16} className="text-emerald-400" /> : <div className="h-4 w-4 rounded-full border border-zinc-700" />}
                            {g.target} Subscribers Goal
                          </span>
                          <span className="text-xs font-mono text-zinc-500">
                            {g.done ? '100%' : `${percent.toFixed(0)}%`}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${
                              g.done ? 'bg-emerald-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-4 text-xs text-yellow-300 flex items-start gap-2">
                  <Award size={18} className="shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Next Milestone Unlock:</span> Once we cross 500 subscribers, we will release a highly requested, custom-edited Bloxd.io Texture Pack and Skin giveaway! Subscribe above to make this goal ✅!
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'schedule' && (
              <motion.div
                key="schedule-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="text-center py-6 space-y-6"
              >
                <div className="flex justify-center">
                  <div className="rounded-full bg-zinc-800/80 p-4 text-red-500">
                    <Calendar size={32} />
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white">Next Video Tutorial Drop</h3>
                  <p className="text-xs text-zinc-400">We post awesome tutorials every weekend. Get ready!</p>
                </div>

                {/* Countdown display */}
                <div className="flex justify-center gap-4">
                  {[
                    { label: 'Days', val: timeLeft.days },
                    { label: 'Hours', val: timeLeft.hours },
                    { label: 'Mins', val: timeLeft.minutes },
                    { label: 'Secs', val: timeLeft.seconds },
                  ].map((unit, idx) => (
                    <div key={idx} className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-3 min-w-16">
                      <div className="text-2xl font-black text-white font-mono">{String(unit.val).padStart(2, '0')}</div>
                      <div className="text-[10px] uppercase font-bold text-zinc-500 mt-1">{unit.label}</div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-zinc-500">
                  Are you ready to learn the next insane S-Tap combo? Make sure notifications are on!
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
