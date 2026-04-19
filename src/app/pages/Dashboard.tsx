import {
  LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";
import { useTheme } from "next-themes";

const TOTAL_BLOCKS = 84; // 12 weeks
const FILLED_BLOCKS = 58;

// Expanded to show Work, Tech Study, DSA Practice, and YouTube hours over the week
const WEEKLY_ACTIVITY_DATA = [
  { day: 'Mon', dsa: 1.5, tech: 2, work: 8, youtube: 2.5 },
  { day: 'Tue', dsa: 1.5, tech: 1.5, work: 8, youtube: 1 },
  { day: 'Wed', dsa: 1, tech: 2, work: 8, youtube: 3 },
  { day: 'Thu', dsa: 2, tech: 2, work: 7, youtube: 2 },
  { day: 'Fri', dsa: 1, tech: 1.5, work: 8, youtube: 1.5 },
  { day: 'Sat', dsa: 3, tech: 4, work: 0, youtube: 5 },
  { day: 'Sun', dsa: 2, tech: 3, work: 0, youtube: 4 },
];

const STUDY_TOPICS_DATA = [
  { name: 'React / Next.js', value: 35, color: '#06b6d4' }, // Cyan
  { name: 'DSA & Algo', value: 25, color: '#10b981' },      // Emerald
  { name: 'AI Agents', value: 20, color: '#8b5cf6' },       // Purple
  { name: 'Node / Backend', value: 12, color: '#f59e0b' },  // Amber
  { name: 'Docker / DevOps', value: 8, color: '#3b82f6' },  // Blue
];

export function Dashboard() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridColor = isDark ? "#27272a" : "#e4e4e7";
  const textColor = isDark ? "#a1a1aa" : "#71717a";

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-lg shadow-lg z-50">
          <p className="font-medium text-sm text-zinc-900 dark:text-white mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm mt-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
              <span className="text-zinc-600 dark:text-zinc-300">
                {entry.name}: <span className="font-semibold text-zinc-900 dark:text-white">{entry.value} hrs</span>
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const TopicTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2.5 rounded-lg shadow-lg">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: payload[0].payload.color }} />
            <span className="font-medium text-zinc-900 dark:text-white">{payload[0].name}</span>
            <span className="text-zinc-500 dark:text-zinc-400 ml-2">{payload[0].value}%</span>
          </div>
        </div>
      );
    }
    return null;
  }

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 flex flex-col gap-8 w-full h-full">
      
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Life & Study Overview</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Track your coding, content creation, and work-life balance.</p>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <MetricCard title="Productivity Streak" value="58 Days" subtitle="Long term active" trend="+12% from last week" positive />
        <MetricCard title="Total Study Hours" value="124 hrs" subtitle="DSA, Frameworks & AI" />
        <MetricCard title="Deep Work Avg" value="6.5 hrs" subtitle="Office + Study combined" />
        <MetricCard title="Sleep Quality" value="7.2 hrs" subtitle="Average this week" trend="-0.3 hrs" positive={false} />
      </div>

      {/* Charts Grid - First Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[350px]">
        {/* Weekly Activity - Stacked Bar Chart */}
        <ChartCard title="Weekly Activity Hours" className="lg:col-span-2 relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart accessibilityLayer={false} id="weekly-activity-bar" data={WEEKLY_ACTIVITY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis key="xaxis" dataKey="day" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <RechartsTooltip key="tooltip" content={<CustomTooltip />} cursor={{ fill: isDark ? '#27272a' : '#f4f4f5' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: textColor }} />
              <Bar key="bar1" dataKey="work" name="Office Work" stackId="a" fill="#3b82f6" maxBarSize={40} />
              <Bar key="bar2" dataKey="youtube" name="YouTube" stackId="a" fill="#ec4899" maxBarSize={40} />
              <Bar key="bar3" dataKey="dsa" name="DSA Practice" stackId="a" fill="#10b981" maxBarSize={40} />
              <Bar key="bar4" dataKey="tech" name="Tech & Frameworks" stackId="a" fill="#06b6d4" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Study Topics Distribution - Pie Chart */}
        <ChartCard title="Study & Build Focus">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart accessibilityLayer={false} id="topics-pie">
              <Pie
                key="pie"
                data={STUDY_TOPICS_DATA}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
              >
                {STUDY_TOPICS_DATA.map((entry, index) => (
                  <Cell key={`topic-cell-${index}`} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <RechartsTooltip key="tooltip" content={<TopicTooltip />} />
              <Legend key="legend" verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', color: textColor }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Grid - Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[350px]">
        {/* Productivity Trends - Line Chart */}
        <ChartCard title="Productivity Output Trend" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart accessibilityLayer={false} id="productivity-line" data={WEEKLY_ACTIVITY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis key="xaxis" dataKey="day" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <RechartsTooltip key="tooltip" content={<CustomTooltip />} />
              <Line
                key="line-dsa"
                type="monotone"
                dataKey="dsa"
                name="DSA Hours"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: isDark ? '#18181b' : '#ffffff', stroke: '#10b981', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                key="line-tech"
                type="monotone"
                dataKey="tech"
                name="Tech Hours"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={{ fill: isDark ? '#18181b' : '#ffffff', stroke: '#06b6d4', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
               <Line
                key="line-yt"
                type="monotone"
                dataKey="youtube"
                name="YouTube Hours"
                stroke="#ec4899"
                strokeWidth={3}
                dot={{ fill: isDark ? '#18181b' : '#ffffff', stroke: '#ec4899', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Activity Heatmap */}
        <ChartCard title="Consistency Matrix">
          <div className="flex-1 flex flex-col justify-center h-full">
            <div className="grid grid-rows-7 grid-flow-col gap-[4px] w-max max-w-full overflow-x-auto custom-scrollbar pb-2 mx-auto">
              {Array.from({ length: TOTAL_BLOCKS }).map((_, idx) => {
                const isFilled = idx < FILLED_BLOCKS;
                const intensity = isFilled ? (Math.sin(idx * 13.37) + 1) / 2 : 0;
                const bgClass = !isFilled 
                  ? "bg-zinc-100 dark:bg-zinc-800/50" 
                  : intensity > 0.7 ? "bg-indigo-600 dark:bg-indigo-500"
                  : intensity > 0.3 ? "bg-indigo-400 dark:bg-indigo-500/70"
                  : "bg-indigo-300 dark:bg-indigo-500/40";

                return (
                  <div
                    key={idx}
                    className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 ${bgClass}`}
                    title={`Day ${idx + 1}`}
                  />
                );
              })}
            </div>
            <div className="flex justify-between mt-6 text-[11px] text-zinc-500 dark:text-zinc-400 font-medium px-2">
              <span>Past</span>
              <span className="flex items-center gap-1.5">
                Less
                <span className="w-3 h-3 rounded-sm bg-zinc-100 dark:bg-zinc-800/50" />
                <span className="w-3 h-3 rounded-sm bg-indigo-300 dark:bg-indigo-500/40" />
                <span className="w-3 h-3 rounded-sm bg-indigo-400 dark:bg-indigo-500/70" />
                <span className="w-3 h-3 rounded-sm bg-indigo-600 dark:bg-indigo-500" />
                More
              </span>
              <span>Today</span>
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm mt-4">
        <div className="px-6 py-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-semibold text-zinc-900 dark:text-white">Recent Activities</h3>
          <button className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline">View All</button>
        </div>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
          <ActivityRow task="Built AI Agent ReAct Loop" category="Tech & AI" type="Tech Study" duration="2.5 hrs" date="Today, 14:30" />
          <ActivityRow task="Recorded Next.js Tutorial" category="YouTube" type="Content" duration="3 hrs" date="Today, 10:15" />
          <ActivityRow task="146. LRU Cache" category="DSA Practice" type="DSA Practice" duration="45 mins" date="Yesterday" />
          <ActivityRow task="Dockerize Backend API" category="Tech & DevOps" type="Project" duration="1.5 hrs" date="Yesterday" />
        </div>
      </div>
      
    </div>
  );
}

function MetricCard({ title, value, subtitle, trend, positive }: { title: string, value: string, subtitle: string, trend?: string, positive?: boolean }) {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm transition-colors flex flex-col gap-2 relative overflow-hidden">
      <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
        {title}
      </div>
      <div className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mt-1">
        {value}
      </div>
      <div className="flex items-center justify-between mt-auto pt-2">
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          {subtitle}
        </div>
        {trend && (
          <div className={`text-xs font-medium px-2 py-0.5 rounded-full ${positive ? 'text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10' : 'text-rose-700 bg-rose-50 dark:text-rose-400 dark:bg-rose-500/10'}`}>
            {trend}
          </div>
        )}
      </div>
    </div>
  );
}

function ChartCard({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col ${className}`}>
      <h3 className="font-semibold text-zinc-900 dark:text-white mb-6">{title}</h3>
      <div className="flex-1 w-full min-h-[220px]">
        {children}
      </div>
    </div>
  );
}

function ActivityRow({ task, category, type, duration, date }: { task: string, category: string, type: string, duration: string, date: string }) {
  const typeStyles = 
    type.includes('DSA') ? 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10' : 
    type.includes('Tech') || type.includes('Project') ? 'text-cyan-600 bg-cyan-50 dark:text-cyan-400 dark:bg-cyan-500/10' : 
    type === 'Content' ? 'text-pink-600 bg-pink-50 dark:text-pink-400 dark:bg-pink-500/10' : 
    'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-500/10';
  
  const typeDot = 
    type.includes('DSA') ? 'bg-emerald-500' : 
    type.includes('Tech') || type.includes('Project') ? 'bg-cyan-500' : 
    type === 'Content' ? 'bg-pink-500' : 
    'bg-blue-500';

  return (
    <div className="flex items-center justify-between py-4 px-6 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors group">
      <div className="flex items-center gap-4 lg:gap-6">
        <span className="text-sm text-zinc-500 dark:text-zinc-400 w-24 hidden sm:block">
          {date}
        </span>
        <div>
          <div className="font-medium text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {task}
          </div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{category}</div>
        </div>
      </div>
      <div className="flex items-center gap-4 lg:gap-6">
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${typeStyles}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${typeDot}`} />
          {type}
        </div>
        <span className="text-sm text-zinc-500 dark:text-zinc-400 w-16 text-right">{duration}</span>
      </div>
    </div>
  );
}
