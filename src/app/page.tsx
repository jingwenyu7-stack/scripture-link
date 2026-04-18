'use client';

import { useState } from 'react';
import { Settings, Image as ImageIcon, Users, ChevronRight, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';
import { CapsuleGenerator } from '@/components/CapsuleGenerator';

export default function Home() {
  const [isCapsuleOpen, setIsCapsuleOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <CapsuleGenerator 
        isOpen={isCapsuleOpen} 
        onClose={() => setIsCapsuleOpen(false)} 
        verse={{ text: '应当一无挂虑，只要凡事藉着祷告、祈求，和感谢，将你们所要的告诉神。', ref: '腓立比书 4:6' }} 
      />
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between bg-white/50 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white shadow-sm" />
          <span className="font-bold text-lg tracking-tight">Scripture Link</span>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Settings size={22} className="text-gray-600" />
        </button>
      </header>

      <div className="flex-1 px-6 py-4 space-y-8">
        {/* Daily Inspiration Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl group cursor-pointer"
        >
          {/* Mesh Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 opacity-90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.4),transparent)]" />
          
          <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest uppercase opacity-70">Daily Inspiration</span>
              <div className="h-px w-8 bg-white/30" />
            </div>
            
            <div className="space-y-6">
              <p className="text-3xl font-serif leading-tight">
                “应当一无挂虑，只要凡事藉着祷告、祈求，和感谢，将你们所要的告诉神。”
              </p>
              <p className="text-lg opacity-80">— 腓立比书 4:6</p>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setIsCapsuleOpen(true)}
                className="flex-1 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-2xl flex items-center justify-center gap-2 transition-all font-medium"
              >
                <ImageIcon size={18} />
                生成美图
              </button>
              <button className="flex-1 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-2xl flex items-center justify-center gap-2 transition-all font-medium">
                <Users size={18} />
                加入搭子
              </button>
            </div>
          </div>
        </motion.div>

        {/* Spiritual Garden */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">我的灵性花园</h2>
            <button className="text-sm text-indigo-600 font-medium flex items-center">
              查看详情 <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="bg-gray-50 rounded-3xl p-6 relative overflow-hidden group">
            <div className="flex items-start justify-between relative z-10">
              <div className="space-y-1">
                <p className="text-sm text-gray-500">已持续生长 12 天</p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">Lv.3 幼苗</span>
                  <div className="flex items-center gap-1 text-blue-600">
                    <Droplets size={14} fill="currentColor" />
                    <span className="text-xs font-bold">12/20</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated 3D Tree (SVG with animation) */}
            <div className="h-48 flex items-center justify-center mt-4">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [-1, 1, -1]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M60 150V100" stroke="#78350F" strokeWidth="8" strokeLinecap="round"/>
                  <motion.path 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    d="M60 100C60 100 20 80 20 50C20 20 60 10 60 10C60 10 100 20 100 50C100 80 60 100 60 100Z" 
                    fill="#22C55E" 
                    className="drop-shadow-lg"
                  />
                  <circle cx="45" cy="40" r="4" fill="#FACC15" />
                  <circle cx="75" cy="55" r="4" fill="#FACC15" />
                  <circle cx="60" cy="30" r="4" fill="#FACC15" />
                </svg>
                {/* Glow effect */}
                <div className="absolute inset-0 bg-green-400/20 blur-3xl -z-10 rounded-full" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Comics Section */}
        <section className="space-y-4 pb-8">
          <h2 className="text-xl font-bold">趣味漫画更新</h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=800" 
              alt="Comic preview"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white">
              <p className="text-xs font-bold opacity-70 mb-1">NEW CHAPTER</p>
              <h3 className="text-lg font-bold">保罗的第三次旅行</h3>
              <p className="text-sm opacity-80 mt-1">穿越以弗所的奇妙历险...</p>
            </div>
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white border border-white/30">
              第 12 话
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
