
import React, { useState, useEffect } from 'react';
import { VisualPattern } from '../types';

interface PersonaVisualizerProps {
  pattern: VisualPattern;
  isActive: boolean;
}

export const PersonaVisualizer: React.FC<PersonaVisualizerProps> = ({ pattern, isActive }) => {
  const [customImages, setCustomImages] = useState<{ [key: string]: string }>({});

  // 每次组件加载时，从本地存储读取用户上传过的图片
  useEffect(() => {
    const savedA = localStorage.getItem('nexus_custom_alpha');
    const savedB = localStorage.getItem('nexus_custom_beta');
    setCustomImages({
      [VisualPattern.ENTITY_ALPHA]: savedA || "/persona_a.webp",
      [VisualPattern.ENTITY_BETA]: savedB || "/persona_b.webp"
    });

    // 监听 storage 事件，确保设置页面更新后，仪表盘同步刷新
    const handleStorage = () => {
      setCustomImages({
        [VisualPattern.ENTITY_ALPHA]: localStorage.getItem('nexus_custom_alpha') || "/persona_a.webp",
        [VisualPattern.ENTITY_BETA]: localStorage.getItem('nexus_custom_beta') || "/persona_b.webp"
      });
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const renderEntity = (src: string) => (
    <div className="stage-3d relative w-72 h-96 flex items-center justify-center">
      {/* 底部全息基座 */}
      <div className="absolute bottom-10 w-48 h-12 bg-violet-600/20 rounded-[100%] blur-3xl animate-pulse"></div>
      <div className="absolute bottom-12 w-40 h-4 border-2 border-violet-400/30 rounded-[100%] shadow-[0_0_40px_rgba(139,92,246,0.6)]"></div>
      
      {/* 核心 3D 实体 */}
      <div className="entity-3d relative w-full h-full flex items-center justify-center">
        {/* 内置数字扫描线 */}
        <div className="absolute inset-x-4 top-4 bottom-12 overflow-hidden pointer-events-none z-20 rounded-3xl opacity-50">
          <div className="scanline"></div>
        </div>
        
        {/* Fix: Replaced non-standard WebkitUserDrag style with standard draggable attribute */}
        <img 
          src={src} 
          alt="AI Persona" 
          className="h-[95%] w-auto object-contain digital-aura relative z-10 select-none"
          draggable={false}
          style={{ 
            filter: 'drop-shadow(0 0 30px rgba(139,92,246,0.5))'
          }}
          onError={(e) => {
            // 如果本地图片路径失效，显示占位符
            (e.target as any).src = "https://cdn-icons-png.flaticon.com/512/2103/2103633.png";
          }}
        />
        
        {/* 环境粒子装饰 */}
        <div className="absolute inset-0 border border-violet-500/10 rounded-full animate-[spin_12s_linear_infinite] pointer-events-none"></div>
        <div className="absolute inset-8 border border-violet-500/5 rounded-full animate-[spin_20s_linear_infinite_reverse] pointer-events-none"></div>
      </div>
    </div>
  );

  const renderAbstract = () => {
    switch (pattern) {
      case VisualPattern.SINGULARITY:
        return (
          <div className="w-48 h-48 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-violet-500/20 blur-3xl animate-pulse"></div>
            <div className="w-6 h-6 bg-white rounded-full shadow-[0_0_30px_white] animate-ping"></div>
            <div className="absolute w-40 h-40 border border-violet-500/20 rounded-full animate-[spin_8s_linear_infinite]"></div>
          </div>
        );
      case VisualPattern.NEURAL_FLOW:
        return (
          <div className="w-48 h-48 flex items-center justify-center gap-1.5">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className="w-2 bg-gradient-to-t from-violet-600 to-fuchsia-400 rounded-full animate-bounce" 
                style={{ 
                  animationDelay: `${i * 0.15}s`, 
                  height: `${30 + Math.random() * 70}%`,
                  animationDuration: '1.2s'
                }}
              ></div>
            ))}
          </div>
        );
      default: return null;
    }
  };

  const currentSrc = customImages[pattern];

  return (
    <div className={`transition-all duration-1000 transform ${isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-30 blur-sm'}`}>
      {pattern.startsWith('ENTITY') && currentSrc ? renderEntity(currentSrc) : renderAbstract()}
    </div>
  );
};
