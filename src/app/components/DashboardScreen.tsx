import { LayoutGrid, Code2, Trophy, Settings } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip, XAxis } from "recharts";

const STREAK_DAYS = 35; // 5 weeks * 7 days
const CURRENT_DAY = 18; // 42 is too big for a 35 block grid. Wait, prompt says "42 blocks are filled". So we need more than 42 blocks.

// Ah, prompt says "42 blocks are filled with Cyber Lime. The remaining grid of the month is empty".
// If 42 days are filled, the "month" phrase implies the *current* month is partly filled and past months are filled.
// A common heatmap shows a full year, but here a 60-day or 90-day sprint makes sense.
// Let's use 60 blocks (or 70 = 10 weeks) so we can fill 42 blocks.
const TOTAL_BLOCKS = 70; // 10 weeks
const FILLED_BLOCKS = 42;

const MOCK_DATA = Array.from({ length: 15 }).map((_, i) => ({
  name: `Test ${i}`,
  time: Math.max(20, Math.min(60, 42 + (Math.random() * 20 - 10))),
}));

export function DashboardScreen() {
  return (
    <div className="flex flex-col h-screen w-full bg-[#0A0A0A] text-white font-['Inter_Tight'] overflow-hidden">
      {/* Top Header (Full Width) */}
      <header className="flex h-[60px] items-center justify-between border-b border-[#1A1A1A] px-6 bg-[#0A0A0A] flex-shrink-0 z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold tracking-tighter text-white uppercase leading-none">
            CORE
          </h1>
        </div>
        <div className="font-['JetBrains_Mono'] text-[11px] text-neutral-400 tracking-widest uppercase flex items-center gap-2">
          <span className="text-[#CCFF00]">STATUS: ACTIVE</span>
          <span className="text-neutral-600">//</span>
          <span className="text-white">SESSION_ID: 9481</span>
        </div>
      </header>

      {/* Main App Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar (Slim) */}
        <aside className="w-[60px] flex-shrink-0 flex flex-col items-center border-r border-[#1A1A1A] bg-[#0A0A0A] py-6 space-y-8 z-10 relative">
          <button className="text-[#CCFF00] hover:text-white transition-colors opacity-100 hover:opacity-80">
            <LayoutGrid size={20} strokeWidth={1.5} />
          </button>
          <button className="text-neutral-600 hover:text-white transition-colors">
            <Code2 size={20} strokeWidth={1.5} />
          </button>
          <button className="text-neutral-600 hover:text-white transition-colors">
            <Trophy size={20} strokeWidth={1.5} />
          </button>
          <div className="mt-auto pb-4">
            <button className="text-neutral-600 hover:text-white transition-colors">
              <Settings size={20} strokeWidth={1.5} />
            </button>
          </div>
        </aside>

        {/* Main Dashboard Grid - 2 Columns */}
        <div className="flex flex-1 overflow-hidden bg-[#0A0A0A] relative">
          
          {/* Column 1: The Sprint (Left, 2/3 width) */}
          <section className="w-2/3 border-r border-[#1A1A1A] p-[100px] overflow-y-auto custom-scrollbar flex flex-col gap-[100px]">
            
            {/* The Sprint Section */}
            <div>
              <div className="font-['JetBrains_Mono'] text-[#CCFF00] text-xl font-bold tracking-widest uppercase mb-4 flex items-center gap-4">
                <span className="h-[1px] w-8 bg-[#CCFF00]" />
                THE_SPRINT
              </div>
              <h2 className="font-['JetBrains_Mono'] text-[#CCFF00] text-7xl font-bold mb-16 uppercase tracking-tighter leading-none">
                DAY_42
              </h2>
              
              <div className="flex flex-col gap-6">
                <div className="grid grid-rows-7 grid-flow-col gap-2 w-max">
                  {Array.from({ length: TOTAL_BLOCKS }).map((_, idx) => {
                    const isFilled = idx < FILLED_BLOCKS;
                    return (
                      <div
                        key={idx}
                        className={`w-5 h-5 border transition-all duration-300 ${
                          isFilled
                            ? "bg-[#CCFF00] border-[#CCFF00]"
                            : "bg-transparent border-[#1A1A1A] hover:border-neutral-700"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Current Task Section */}
            <div>
              <div className="font-['JetBrains_Mono'] text-xs text-neutral-600 tracking-widest uppercase mb-4 flex items-center gap-4">
                <span className="h-[1px] w-8 bg-[#1A1A1A]" />
                CURRENT_TASK
              </div>
              <div className="border border-[#1A1A1A] bg-[#161616] p-10 relative group transition-colors hover:border-[#333]">
                {/* Accent Strip */}
                <div className="absolute top-0 left-0 w-[4px] h-full bg-[#CCFF00]" />
                
                <h3 className="text-4xl font-bold mb-8 pl-4 tracking-tight text-white">
                  146. LRU Cache (Hard)
                </h3>
                
                <div className="flex flex-wrap gap-4 pl-4 font-['JetBrains_Mono'] text-xs uppercase tracking-widest">
                  <span className="border border-[#CCFF00] text-[#CCFF00] px-4 py-2 bg-[#CCFF00]/5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#CCFF00] inline-block" />
                    O(1) GET
                  </span>
                  <span className="border border-[#CCFF00] text-[#CCFF00] px-4 py-2 bg-[#CCFF00]/5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#CCFF00] inline-block" />
                    O(1) PUT
                  </span>
                  <span className="border border-white text-white px-4 py-2 bg-white/5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 border border-white inline-block" />
                    PENDING
                  </span>
                </div>
              </div>
            </div>

          </section>

          {/* Column 2: Performance Log (Right, 1/3 width) */}
          <section className="w-1/3 flex flex-col h-full bg-[#0A0A0A] relative">
            
            <div className="p-[100px] flex-1 overflow-y-auto custom-scrollbar flex flex-col">
              
              <div className="font-['JetBrains_Mono'] text-[#CCFF00] text-xl font-bold tracking-widest uppercase mb-8 flex items-center gap-4">
                <span className="h-[1px] w-8 bg-[#CCFF00]" />
                PERFORMANCE_LOG
              </div>

              <div className="font-['JetBrains_Mono'] text-xs text-neutral-600 tracking-widest uppercase mb-8 flex items-center gap-4">
                <span className="h-[1px] w-8 bg-[#1A1A1A]" />
                DAILY_SESSION
              </div>

              {/* Input Area */}
              <div className="flex-1 flex flex-col mb-16 min-h-[250px] relative group">
                {/* Decorative corners for industrial feel */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neutral-500 pointer-events-none z-10" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neutral-500 pointer-events-none z-10" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neutral-500 pointer-events-none z-10" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neutral-500 pointer-events-none z-10" />
                
                <textarea
                  className="w-full h-full flex-1 bg-[#161616] border border-[#1A1A1A] p-8 font-['JetBrains_Mono'] text-sm text-neutral-300 placeholder-neutral-600 focus:outline-none focus:border-[#CCFF00] resize-none transition-colors"
                  placeholder="// Paste code snippet or complexity analysis here..."
                  spellCheck={false}
                />
              </div>

              {/* Stats & Visualizations */}
              <div className="space-y-6">
                <div className="border border-[#1A1A1A] bg-[#161616] p-6 group transition-colors hover:border-[#333]">
                  <div className="flex justify-between items-end mb-6 font-['JetBrains_Mono']">
                    <span className="text-xs text-neutral-500 tracking-widest uppercase">
                      Time Complexity Avg
                    </span>
                    <span className="text-[#CCFF00] text-sm">~42ms</span>
                  </div>
                  <div className="h-[100px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={MOCK_DATA}>
                        <Line
                          type="linear"
                          dataKey="time"
                          stroke="#CCFF00"
                          strokeWidth={1.5}
                          dot={false}
                          isAnimationActive={true}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="flex justify-between items-center border border-[#1A1A1A] bg-[#161616] p-6 font-['JetBrains_Mono'] group transition-colors hover:border-[#333]">
                  <span className="text-xs text-neutral-500 tracking-widest uppercase">
                    Problems Attempted
                  </span>
                  <span className="text-2xl text-white font-bold tracking-tighter">
                    12<span className="text-neutral-600 text-lg">/50</span>
                  </span>
                </div>
              </div>

            </div>

            {/* Bottom CTA (Fixed at bottom of right column) */}
            <div className="p-8 border-t border-[#1A1A1A] bg-[#0A0A0A] mt-auto">
              <button className="w-full bg-[#CCFF00] text-[#0A0A0A] font-['JetBrains_Mono'] font-bold text-sm uppercase tracking-widest py-6 hover:bg-white transition-colors relative group overflow-hidden">
                <span className="relative z-10">Submit Session</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </button>
            </div>
            
          </section>

        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0A0A0A;
          border-left: 1px solid #1A1A1A;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1A1A1A;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #333;
        }
      `}</style>
    </div>
  );
}
