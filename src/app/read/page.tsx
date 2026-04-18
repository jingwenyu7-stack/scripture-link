'use client';

import { useState } from 'react';
import { ChevronLeft, Type, Share2, Highlighter, StickyNote, MoreHorizontal, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const BIBLE_DATA = [
  {
    en: "In the beginning God created the heavens and the earth.",
    cn: "起初，神创造天地。",
    verse: 1
  },
  {
    en: "Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.",
    cn: "地是空虚混沌，渊面黑暗；神的灵运行在水面上。",
    verse: 2
  },
  {
    en: "And God said, 'Let there be light,' and there was light.",
    cn: "神说：“要有光”，就有了光。",
    verse: 3
  },
  {
    en: "God saw that the light was good, and he separated the light from the darkness.",
    cn: "神看光是好的，就把光暗分开了。",
    verse: 4
  },
  {
    en: "God called the light 'day,' and the darkness he called 'night.' And there was evening, and there was morning—the first day.",
    cn: "神称光为“昼”，称暗为“夜”。有晚上，有早晨，这是头一日。",
    verse: 5
  }
];

export default function ReaderPage() {
  const [fontSize, setFontSize] = useState(18);
  const [version, setVersion] = useState('NIV / 和合本');
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-white px-6 py-12 space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-gray-100 rounded-2xl px-5 py-4 flex items-center gap-3 border-2 border-transparent focus-within:border-indigo-500 transition-all">
                <Search size={20} className="text-gray-400" />
                <input 
                  autoFocus
                  placeholder="输入心情，如“考试压力大”..." 
                  className="bg-transparent flex-1 outline-none text-sm font-medium"
                />
              </div>
              <button onClick={() => setIsSearchOpen(false)} className="text-sm font-bold text-gray-400">取消</button>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">推荐搜索</h3>
              <div className="flex flex-wrap gap-2">
                {['感到孤独', '需要勇气', '感恩时刻', '面对挫折'].map(tag => (
                  <button key={tag} className="px-4 py-2 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 rounded-full text-xs font-bold transition-colors">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <header className="px-4 py-3 flex items-center justify-between border-b border-gray-50 sticky top-0 bg-white/80 backdrop-blur-md z-20">
        <div className="flex items-center gap-1">
          <button className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => setVersion(version === 'NIV / 和合本' ? 'ESV / 新译本' : 'NIV / 和合本')}
            className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-600 hover:bg-gray-200 transition-colors"
          >
            {version}
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:bg-gray-100 rounded-full">
            <Search size={20} className="text-gray-600" />
          </button>
          <button 
            onClick={() => setFontSize(prev => prev === 18 ? 22 : 18)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <Type size={20} className="text-gray-600" />
          </button>
        </div>
      </header>

      {/* Reader Content */}
      <main className="flex-1 px-6 py-8 space-y-10">
        <div className="space-y-2 mb-12">
          <h1 className="text-3xl font-bold tracking-tight">创世记 1章</h1>
          <p className="text-sm text-gray-400 font-medium">Genesis Chapter 1</p>
        </div>

        <div className="space-y-12">
          {BIBLE_DATA.map((item) => (
            <motion.div
              key={item.verse}
              onClick={() => setSelectedVerse(selectedVerse === item.verse ? null : item.verse)}
              className={cn(
                "relative group cursor-pointer rounded-2xl transition-all duration-300",
                selectedVerse === item.verse ? "bg-indigo-50/50 -mx-4 px-4 py-6" : ""
              )}
            >
              <div className="space-y-4">
                <p 
                  className="text-gray-400 font-serif italic leading-relaxed"
                  style={{ fontSize: fontSize - 2 }}
                >
                  <span className="text-[10px] font-sans font-bold align-top mr-2 opacity-50">{item.verse}</span>
                  {item.en}
                </p>
                <p 
                  className="text-gray-900 font-medium leading-loose"
                  style={{ fontSize: fontSize }}
                >
                  {item.cn}
                </p>
              </div>

              {/* Action Menu (Floating) */}
              <AnimatePresence>
                {selectedVerse === item.verse && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="absolute -top-14 left-1/2 -translate-x-1/2 bg-white shadow-2xl rounded-full px-2 py-1 flex items-center gap-1 border border-gray-100 z-10"
                  >
                    <MenuButton icon={Highlighter} label="高亮" color="text-yellow-500" />
                    <MenuButton icon={StickyNote} label="笔记" color="text-blue-500" />
                    <MenuButton icon={Share2} label="胶囊" color="text-purple-500" />
                    <div className="w-px h-4 bg-gray-200 mx-1" />
                    <MenuButton icon={MoreHorizontal} label="更多" color="text-gray-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Bottom Progress */}
      <footer className="px-6 py-4 bg-white border-t border-gray-50 sticky bottom-16">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="w-[2%] h-full bg-indigo-500 rounded-full" />
          </div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Genesis 1 / 50
          </span>
        </div>
      </footer>
    </div>
  );
}

function MenuButton({ icon: Icon, label, color }: { icon: any, label: string, color: string }) {
  return (
    <button className="flex flex-col items-center gap-0.5 px-3 py-1 hover:bg-gray-50 rounded-full transition-colors group">
      <Icon size={16} className={cn("transition-colors", color)} />
      <span className="text-[9px] font-bold text-gray-500">{label}</span>
    </button>
  );
}
