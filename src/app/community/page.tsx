'use client';

import { Users, Plus, MessageCircle, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const BUDDIES = [
  { name: '晨曦读经小组', members: 12, topic: '罗马书精读' },
  { name: '文艺青年团契', members: 45, topic: '信仰与艺术' },
  { name: '深夜灵修搭子', members: 8, topic: '诗篇默想' }
];

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50/50">
      <header className="px-6 py-4 bg-white/50 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between">
        <h1 className="text-xl font-bold">读经搭子</h1>
        <button className="p-2 bg-indigo-600 text-white rounded-full shadow-lg shadow-indigo-200">
          <Plus size={20} />
        </button>
      </header>

      <main className="flex-1 px-6 py-4 space-y-6">
        <section className="space-y-4">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">活跃小组</h2>
          <div className="space-y-3">
            {BUDDIES.map((buddy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                    {buddy.name[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{buddy.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{buddy.members} 位成员 · {buddy.topic}</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-gray-50 text-indigo-600 text-xs font-bold rounded-full hover:bg-indigo-50 transition-colors">
                  加入
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">灵感广场</h2>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                <div className="aspect-square bg-gradient-to-tr from-gray-100 to-gray-50 flex items-center justify-center p-4">
                  <p className="text-[10px] text-center text-gray-500 font-serif line-clamp-4 italic">
                    “起初，神创造天地。地是空虚混沌，渊面黑暗...”
                  </p>
                </div>
                <div className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-indigo-100" />
                    <span className="text-[10px] font-bold text-gray-600">User_{item}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400">
                    <Heart size={12} />
                    <span className="text-[10px] font-bold">12</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
