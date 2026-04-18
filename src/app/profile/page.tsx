'use client';

import { Settings, LogOut, ChevronRight, Bookmark, Clock, Award, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="px-6 pt-12 pb-8 flex flex-col items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-4 border-white shadow-2xl" />
          <div className="absolute -bottom-1 -right-1 bg-yellow-400 p-1.5 rounded-full border-2 border-white shadow-md">
            <Star size={16} className="text-white" fill="currentColor" />
          </div>
        </div>
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">灵修者</h1>
          <p className="text-sm text-gray-400 font-medium">已在经纬度过 125 天</p>
        </div>
      </header>

      <main className="flex-1 px-6 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard icon={Award} value="12" label="徽章" color="text-yellow-500" bg="bg-yellow-50" />
          <StatCard icon={Clock} value="45h" label="读经时长" color="text-blue-500" bg="bg-blue-50" />
          <StatCard icon={Bookmark} value="8" label="收藏夹" color="text-purple-500" bg="bg-purple-50" />
        </div>

        {/* Menu */}
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">设置</h2>
          <div className="space-y-1">
            <MenuItem label="账号设置" />
            <MenuItem label="通知提醒" />
            <MenuItem label="阅读偏好" />
            <MenuItem label="关于经纬" />
            <button className="w-full px-5 py-4 flex items-center justify-between text-red-500 hover:bg-red-50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <LogOut size={20} />
                <span className="font-bold text-sm">退出登录</span>
              </div>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, value, label, color, bg }: { icon: any, value: string, label: string, color: string, bg: string }) {
  return (
    <div className={cn("p-4 rounded-[24px] flex flex-col items-center gap-2", bg)}>
      <Icon size={20} className={color} />
      <div className="text-center">
        <p className="text-lg font-bold text-gray-900">{value}</p>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</p>
      </div>
    </div>
  );
}

import { cn } from '@/lib/utils';

function MenuItem({ label }: { label: string }) {
  return (
    <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 rounded-2xl transition-colors group">
      <span className="font-bold text-sm text-gray-700">{label}</span>
      <ChevronRight size={18} className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
    </button>
  );
}
