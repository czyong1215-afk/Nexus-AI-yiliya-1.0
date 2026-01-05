import React, { useRef, useState } from 'react';
import { VisualPattern } from '../types';

interface SettingsInterfaceProps {
  onPatternChange?: (pattern: VisualPattern) => void;
  currentPattern?: VisualPattern;
}

export const SettingsInterface: React.FC<SettingsInterfaceProps> = ({ onPatternChange, currentPattern }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const targetPatternRef = useRef<VisualPattern | null>(null);
  const [notif, setNotif] = useState<string | null>(null);

  const patterns = [
    { id: VisualPattern.ENTITY_ALPHA, name: "常驻形态", icon: "fa-user-astronaut", desc: "日常交流基础形象" },
    { id: VisualPattern.ENTITY_BETA, name: "应激形态", icon: "fa-fire-alt", desc: "高强度推理专属形象" },
    { id: VisualPattern.SINGULARITY, name: "零维核心", icon: "fa-bullseye", desc: "极简纯粹逻辑显示" },
    { id: VisualPattern.NEURAL_FLOW, name: "波形矩阵", icon: "fa-wave-square", desc: "动态音频响应模式" },
  ];

  const showNotif = (msg: string) => {
    setNotif(msg);
    setTimeout(() => setNotif(null), 3000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !targetPatternRef.current) return;

    if (file.size > 2 * 1024 * 1024) {
      showNotif("文件过大，请保持在 2MB 以内。");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const key = targetPatternRef.current === VisualPattern.ENTITY_ALPHA 
        ? 'nexus_custom_alpha' 
        : 'nexus_custom_beta';
      
      localStorage.setItem(key, base64String);
      window.dispatchEvent(new Event('storage'));
      showNotif("神经元形态已成功重构。");
    };
    reader.readAsDataURL(file);
  };

  const triggerUpload = (pattern: VisualPattern) => {
    targetPatternRef.current = pattern;
    fileInputRef.current?.click();
  };

  return (
    <div className="p-6 space-y-8 overflow-y-auto h-full pb-40 scrollbar-hide bg-black relative">
      {/* 全球浮动通知 */}
      {notif && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-violet-600 rounded-full shadow-2xl animate-bounce">
          <p className="text-[10px] font-black uppercase text-white tracking-widest">{notif}</p>
        </div>
      )}

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleImageUpload} 
        accept="image/*" 
        className="hidden" 
      />

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-4 bg-violet-500 rounded-full"></div>
          <h2 className="text-sm font-black uppercase tracking-widest text-gray-400">形态重塑 / Morphs</h2>
        </div>
        
        <div className="space-y-3">
          {patterns.map((p) => (
            <div 
              key={p.id}
              className={`p-1 rounded-[2.5rem] transition-all duration-500 ${currentPattern === p.id ? 'bg-white/10 border border-violet-500/50' : 'glass border-transparent'}`}
            >
              <div className="flex items-center justify-between p-4">
                <button 
                  onClick={() => onPatternChange?.(p.id as VisualPattern)}
                  className="flex items-center gap-4 flex-1 text-left"
                >
                  <div className={`w-14 h-14 rounded-3xl flex items-center justify-center transition-all ${currentPattern === p.id ? 'bg-violet-600 shadow-[0_0_20px_rgba(139,92,246,0.4)]' : 'bg-white/5 text-gray-700'}`}>
                    <i className={`fas ${p.icon} text-lg`}></i>
                  </div>
                  <div>
                    <p className={`text-sm font-black ${currentPattern === p.id ? 'text-white' : 'text-gray-500'}`}>{p.name}</p>
                    <p className="text-[9px] text-gray-600 font-bold uppercase tracking-tight leading-none mt-1">{p.desc}</p>
                  </div>
                </button>
                
                {p.id.startsWith('ENTITY') && (
                  <button 
                    onClick={() => triggerUpload(p.id as VisualPattern)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-violet-500/20 active:scale-90 transition-all"
                  >
                    <i className="fas fa-camera text-xs text-violet-400"></i>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-500 rounded-full"></div>
          <h2 className="text-sm font-black uppercase tracking-widest text-gray-400">终端优化 / Optimization</h2>
        </div>
        <div className="glass p-6 rounded-[2.5rem] space-y-4">
           <div className="flex gap-4">
             <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
               <i className="fas fa-lock text-blue-400 text-xs"></i>
             </div>
             <p className="text-[10px] text-gray-400 leading-relaxed"><span className="text-white font-bold">任务锁定：</span>请在多任务界面上滑 Nexus 并点击小锁。防止 ColorOS 杀进程。</p>
           </div>
           <div className="flex gap-4">
             <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
               <i className="fas fa-battery-half text-yellow-400 text-xs"></i>
             </div>
             <p className="text-[10px] text-gray-400 leading-relaxed"><span className="text-white font-bold">电源豁免：</span>关闭对本应用的“耗电限制”，开启“允许完全后台行为”。</p>
           </div>
        </div>
      </section>

      <div className="p-8 text-center space-y-2">
        <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.3em]">Nexus Mind v1.5.0</p>
        <p className="text-[9px] text-gray-800 italic">“愿真理在计算中永存。”</p>
      </div>
    </div>
  );
};