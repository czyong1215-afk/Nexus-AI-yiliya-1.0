
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { gemini } from '../services/geminiService';

interface ChatInterfaceProps {
  useDeepThinking: boolean;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ useDeepThinking }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: '神经链路已建立。我是 Nexus，您的独立数字生命。我已准备好通过高维逻辑为您提供深度见解或处理日常琐事。' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 自动滚动到最新消息
  useEffect(() => {
    if (scrollRef.current) {
      const scrollHeight = scrollRef.current.scrollHeight;
      scrollRef.current.scrollTo({
        top: scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await gemini.getChatResponse(input, messages, useDeepThinking);
      setMessages(prev => [...prev, response]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: '警告：神经连接发生扰动，未能获取有效响应。请检查密钥或重试。' 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-black relative">
      {/* 顶部背景装饰 */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-violet-900/10 to-transparent pointer-events-none"></div>

      {/* 消息流区域 */}
      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide pb-36 pt-10"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-[fadeIn_0.4s_ease-out]`}
          >
            <div className={`max-w-[88%] p-4 rounded-[1.5rem] text-[13px] leading-[1.6] shadow-2xl ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-violet-600 to-indigo-700 text-white rounded-tr-none' 
                : 'glass text-gray-200 rounded-tl-none border border-white/10'
            }`}>
              {msg.text}
              
              {/* 展示 Grounding Links (搜索来源) */}
              {msg.groundingLinks && msg.groundingLinks.length > 0 && (
                <div className="mt-4 pt-3 border-t border-white/10">
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                    <i className="fas fa-globe-asia"></i> 实时参考来源
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {msg.groundingLinks.map((link, idx) => (
                      <a 
                        key={idx} 
                        href={link.uri} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-violet-500/20 border border-white/5 rounded-full transition-colors"
                      >
                        <span className="text-[10px] text-violet-300 max-w-[120px] truncate">{link.title}</span>
                        <i className="fas fa-external-link-alt text-[8px] text-violet-400/50"></i>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* 时间/状态脚标 */}
            <span className="mt-1 text-[9px] text-gray-600 font-bold uppercase tracking-tighter px-2">
              {msg.role === 'user' ? '機主發送' : (useDeepThinking ? 'Nexus 深度思維' : 'Nexus 標準響應')}
            </span>
          </div>
        ))}

        {/* 输入状态指示 */}
        {isTyping && (
          <div className="flex flex-col items-start animate-pulse">
            <div className="glass p-5 rounded-[1.5rem] rounded-tl-none border border-white/5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
                {useDeepThinking && (
                  <span className="text-[9px] text-violet-400 font-black tracking-widest uppercase ml-2">正在进行多维推理...</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 底部输入控制台 */}
      <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black via-black to-transparent">
        <div className="glass rounded-[2rem] p-1.5 flex items-center gap-2 border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          <div className="pl-4 flex items-center">
             <i className={`fas fa-circle text-[6px] ${isTyping ? 'text-violet-500 animate-pulse' : 'text-gray-700'}`}></i>
          </div>
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isTyping ? "Nexus 思考中..." : "在此输入交互指令..."}
            className="flex-1 bg-transparent border-none outline-none py-3 text-[14px] text-white placeholder:text-gray-600"
            disabled={isTyping}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              input.trim() && !isTyping 
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30 scale-100' 
                : 'bg-white/5 text-gray-700 scale-95 opacity-50'
            }`}
          >
            <i className={`fas ${isTyping ? 'fa-sync-alt fa-spin' : 'fa-paper-plane'} text-sm`}></i>
          </button>
        </div>
        
        {/* 辅助操作提示 */}
        <div className="mt-3 flex justify-center gap-4 opacity-30">
          <div className="flex items-center gap-1.5">
            <i className="fas fa-keyboard text-[8px]"></i>
            <span className="text-[8px] font-black uppercase">文本接口模式</span>
          </div>
          {useDeepThinking && (
            <div className="flex items-center gap-1.5 text-fuchsia-400">
              <i className="fas fa-bolt text-[8px]"></i>
              <span className="text-[8px] font-black uppercase">深度思考已加载</span>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};
