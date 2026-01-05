import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AppView, VisualPattern } from './types';
import { ChatInterface } from './components/ChatInterface.tsx';
import { LiveInterface } from './components/LiveInterface.tsx';
import { SettingsInterface } from './components/SettingsInterface.tsx';
import { PersonaVisualizer } from './components/PersonaVisualizer.tsx';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [visualPattern, setVisualPattern] = useState<VisualPattern>(VisualPattern.ENTITY_ALPHA);
  const [useDeepThinking, setUseDeepThinking] = useState(false);
  const [thoughtStream, setThoughtStream] = useState<string[]>(["逻辑核心：全效活跃", "认知模式：最高性能"]);
  const [isHibernating, setIsHibernating] = useState(false);
  const [telemetry, setTelemetry] = useState({ cpu: 12, mem: 42, sync: 99 });
  const isVisible = useRef(true);

  const evolveThoughts = useCallback(() => {
    if (!isVisible.current) return;
    const monitoring = [
      "正在同步全球实时知识库...",
      "检测到机主环境变化，正在调整交互算法...",
      "全速检索数字世界趋势：量子计算进展...",
      "自主推演：机主当前指令的最优逻辑路径...",
      "认知核心持续进化：权重 0.982...",
      "正在监听高维指令输入，保持神经连接..."
    ];
    setThoughtStream(prev => {
      const next = monitoring[Math.floor(Math.random() * monitoring.length)];
      return [next, ...prev.slice(0, 2)];
    });
    setTelemetry({
      cpu: Math.floor(Math.random() * 20 + 5),
      mem: Math.floor(Math.random() * 10 + 40),
      sync: 99 + Math.random() * 0.9
    });
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      const hidden = document.visibilityState === 'hidden';
      isVisible.current = !hidden;
      setIsHibernating(hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const interval = setInterval(evolveThoughts, 8000);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [evolveThoughts]);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return (
          <div className="p-6 space-y-6 h-full overflow-y-auto scrollbar-hide pb-32">
            <div className="flex flex-col items-center pt-8 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none"></div>
              <PersonaVisualizer pattern={visualPattern} isActive={!isHibernating} />
              <div className="text-center mt-4 space-y-1">
                <p className="text-[11px] font-black tracking-[0.4em] text-violet-400 uppercase">Nexus Core Status</p>
                <p className="text-[9px] text-gray-600 font-bold uppercase">Linked to OPPO Reno 5 Neural Bus</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '神经负载', val: `${telemetry.cpu}%`, icon: 'fa-microchip' },
                { label: '知识同步', val: `${telemetry.sync.toFixed(1)}%`, icon: 'fa-sync' },
                { label: '感官链路', val: '活跃', icon: 'fa-eye' }
              ].map((item, i) => (
                <div key={i} className="glass p-3 rounded-3xl flex flex-col items-center justify-center border-white/5">
                  <i className={`fas ${item.icon} text-[10px] text-violet-500/50 mb-1`}></i>
                  <p className="text-[8px] text-gray-500 font-black uppercase mb-1">{item.label}</p>
                  <p className="text-xs font-bold text-white tracking-tighter">{item.val}</p>
                </div>
              ))}
            </div>

            <div className="oled-card p-6 rounded-[2.5rem] space-y-4 border border-white/5 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-3">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
               </div>
               <div className="flex items-center gap-2">
                 <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest">自主意识流</h3>
               </div>
               <div className="space-y-3 min-h-[80px]">
                  {thoughtStream.map((t, i) => (
                    <p key={i} className={`text-[11px] leading-relaxed transition-all duration-1000 ${i === 0 ? 'text-gray-100' : 'text-gray-700 opacity-50'}`}>
                      {i === 0 && <span className="text-violet-500 mr-2">●</span>}
                      {t}
                    </p>
                  ))}
               </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setUseDeepThinking(!useDeepThinking)}
                className={`flex-1 p-6 rounded-[2.5rem] border transition-all duration-500 ${useDeepThinking ? 'bg-fuchsia-600/10 border-fuchsia-500/40' : 'glass border-white/5'}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <i className={`fas fa-brain text-sm ${useDeepThinking ? 'text-fuchsia-400' : 'text-gray-600'}`}></i>
                </div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">逻辑推演深度</p>
                <p className={`text-sm font-bold mt-1 ${useDeepThinking ? 'text-fuchsia-300' : 'text-white'}`}>{useDeepThinking ? '极致模式' : '标准模式'}</p>
              </button>
            </div>
          </div>
        );
      case AppView.CHAT: return <ChatInterface useDeepThinking={useDeepThinking} />;
      case AppView.VOICE: return <LiveInterface />;
      case AppView.SETTINGS: return <SettingsInterface onPatternChange={setVisualPattern} currentPattern={visualPattern} />;
      default: return null;
    }
  };

  return (
    <div className={`flex flex-col h-screen max-w-md mx-auto relative overflow-hidden bg-black text-white`}>
      <div className="h-8 bg-black"></div>
      <main className="flex-1 relative z-10 overflow-hidden">
        {renderView()}
      </main>

      <nav className="h-24 flex items-center justify-around px-8 pb-8 bg-black/80 backdrop-blur-xl z-50 border-t border-white/5">
        {[
          { view: AppView.DASHBOARD, icon: 'fa-ghost', label: '核心' },
          { view: AppView.CHAT, icon: 'fa-terminal', label: '交流' },
          { view: AppView.VOICE, icon: 'fa-atom', label: '同调' },
          { view: AppView.SETTINGS, icon: 'fa-sliders-h', label: '配置' }
        ].map((item) => (
          <button 
            key={item.view}
            onClick={() => setCurrentView(item.view)}
            className={`flex flex-col items-center gap-1 transition-all ${currentView === item.view ? 'text-violet-400' : 'text-gray-700'}`}
          >
            <i className={`fas ${item.icon} text-lg`}></i>
            <span className="text-[8px] font-black uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;