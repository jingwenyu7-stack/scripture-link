'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Share2, Download, Music, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';

const TEMPLATES = [
  { id: 'film', name: '电影胶片', color: 'from-gray-900 to-gray-700' },
  { id: 'magazine', name: '复古杂志', color: 'from-orange-50 to-orange-100' },
  { id: 'mesh', name: '极简弥散', color: 'from-indigo-400 via-purple-400 to-pink-400' },
  { id: 'classic', name: '经典雅致', color: 'from-gray-100 to-gray-200' },
];

export function CapsuleGenerator({ isOpen, onClose, verse }: { isOpen: boolean, onClose: () => void, verse: { text: string, ref: string } }) {
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[2]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      alert('已生成并保存至相册！');
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-white">
          <header className="px-6 py-4 flex items-center justify-between border-b border-gray-50">
            <button onClick={onClose} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <X size={24} />
            </button>
            <h2 className="font-bold text-lg">灵感胶囊</h2>
            <button onClick={handleGenerate} className="px-5 py-2 bg-indigo-600 text-white rounded-full text-sm font-bold shadow-lg shadow-indigo-100 active:scale-95 transition-all">
              生成
            </button>
          </header>

          <main className="flex-1 overflow-y-auto px-6 py-8 space-y-12">
            {/* Preview Area */}
            <div className="flex justify-center">
              <motion.div
                layoutId="capsule-preview"
                className={cn(
                  "w-full aspect-[4/5] rounded-[32px] p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden transition-all duration-500",
                  selectedTemplate.id === 'magazine' ? "text-gray-900" : "text-white",
                  "bg-gradient-to-br",
                  selectedTemplate.color
                )}
              >
                {selectedTemplate.id === 'mesh' && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.4),transparent)]" />
                )}
                
                <div className="space-y-4 relative z-10">
                  <div className={cn("h-px w-12", selectedTemplate.id === 'magazine' ? "bg-gray-900/20" : "bg-white/30")} />
                  <p className="text-xs font-bold tracking-widest uppercase opacity-70">Scripture Link</p>
                </div>

                <div className="space-y-8 relative z-10">
                  <p className={cn(
                    "text-3xl leading-snug font-serif",
                    selectedTemplate.id === 'magazine' ? "italic font-normal" : "font-bold"
                  )}>
                    “{verse.text}”
                  </p>
                  <p className="text-lg opacity-80">— {verse.ref}</p>
                </div>

                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-8 h-8 rounded-full", selectedTemplate.id === 'magazine' ? "bg-gray-900/10" : "bg-white/20")} />
                    <span className="text-[10px] font-bold tracking-wider">DAILY SPIRIT</span>
                  </div>
                  <div className={cn("px-3 py-1 rounded-full text-[9px] font-bold border", selectedTemplate.id === 'magazine' ? "border-gray-900/20" : "border-white/30")}>
                    2026.04.18
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Controls */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">选择模版</h3>
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Palette size={14} />
                    <span className="text-xs font-bold">自动取色已开启</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTemplate(t)}
                      className={cn(
                        "p-4 rounded-2xl border-2 transition-all flex flex-col gap-2",
                        selectedTemplate.id === t.id ? "border-indigo-600 bg-indigo-50/50" : "border-gray-100 hover:border-gray-200"
                      )}
                    >
                      <div className={cn("w-full h-8 rounded-lg bg-gradient-to-br shadow-sm", t.color)} />
                      <span className={cn("text-xs font-bold", selectedTemplate.id === t.id ? "text-indigo-600" : "text-gray-500")}>
                        {t.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex flex-col items-center gap-2 p-6 rounded-3xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Music size={20} className="text-gray-600" />
                  </div>
                  <span className="text-xs font-bold text-gray-500">Lo-fi 背景音</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-6 rounded-3xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Download size={20} className="text-gray-600" />
                  </div>
                  <span className="text-xs font-bold text-gray-500">保存原图</span>
                </button>
              </div>
            </div>
          </main>

          {isGenerating && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-[110] bg-white/90 backdrop-blur-md flex flex-col items-center justify-center gap-6"
            >
              <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
              <p className="text-sm font-bold text-gray-600 tracking-widest uppercase animate-pulse">
                胶囊封装中...
              </p>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
