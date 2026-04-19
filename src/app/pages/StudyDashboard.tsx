import { useState, useMemo } from "react";
import { BookOpen, Plus, Clock, Code2, Layers, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from "recharts";
import { useTheme } from "next-themes";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addStudyRecord } from "../../store/slices/studySlice";

export function StudyDashboard() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const textColor = isDark ? "#a1a1aa" : "#71717a";

  const dispatch = useAppDispatch();
  const records = useAppSelector((state) => state.study.records);

  const [filter, setFilter] = useState("All");

  // Form State
  const [newType, setNewType] = useState("DSA Practice");
  const [newTopic, setNewTopic] = useState("");
  const [newTask, setNewTask] = useState("");
  const [newDuration, setNewDuration] = useState("");
  const [newNotes, setNewNotes] = useState("");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const handleAddRecord = () => {
    if (!newTopic || !newTask || !newDuration) return;

    const record = {
      id: Date.now(),
      date: 'Just Now',
      type: newType,
      topic: newTopic,
      task: newTask,
      duration: parseFloat(newDuration),
      notes: newNotes
    };

    dispatch(addStudyRecord(record));
    setNewTopic("");
    setNewTask("");
    setNewDuration("");
    setNewNotes("");
    setCurrentPage(1); // Jump to first page to show new record
  };

  const handleFilterChange = (opt: string) => {
    setFilter(opt);
    setCurrentPage(1); // Reset page on filter
  };

  // Aggregations
  const stats = useMemo(() => {
    let dsaHours = 0;
    let techHours = 0;
    const topicMap: Record<string, { name: string, hours: number, type: string }> = {};

    records.forEach(r => {
      if (r.type === 'DSA Practice') dsaHours += r.duration;
      if (r.type === 'Tech & Frameworks') techHours += r.duration;

      if (!topicMap[r.topic]) {
        topicMap[r.topic] = { name: r.topic, hours: 0, type: r.type };
      }
      topicMap[r.topic].hours += r.duration;
    });

    const topicChartData = Object.values(topicMap).sort((a, b) => b.hours - a.hours);

    return { dsaHours, techHours, topicChartData };
  }, [records]);

  const filteredRecords = records.filter(r => filter === "All" || r.type === filter);
  
  // Pagination Calculations
  const totalPages = Math.ceil(filteredRecords.length / ITEMS_PER_PAGE);
  const paginatedRecords = filteredRecords.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2.5 rounded-lg shadow-lg">
          <div className="font-medium text-zinc-900 dark:text-white mb-1">{data.name}</div>
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            <span className="font-semibold">{data.hours} hrs</span> total
          </div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{data.type}</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 flex flex-col gap-8 w-full h-full">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Study & Knowledge Hub</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Dedicated dashboard for tracking your DSA algorithms and Tech Frameworks progress.</p>
      </div>

      {/* Top Section: Quick Add & High-Level Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick Add Form */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
            <Plus size={18} className="text-indigo-500" />
            Quick Log Study Session
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-1">
              <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 block">Category</label>
              <select 
                value={newType} onChange={(e) => setNewType(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm"
              >
                <option>DSA Practice</option>
                <option>Tech & Frameworks</option>
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 block">Specific Topic</label>
              <input 
                value={newTopic} onChange={(e) => setNewTopic(e.target.value)}
                placeholder={newType === "DSA Practice" ? "e.g. Trees, DP" : "e.g. Next.js, Go"}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm"
              />
            </div>
            <div className="md:col-span-1">
              <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 block">Task / Concept</label>
              <input 
                value={newTask} onChange={(e) => setNewTask(e.target.value)}
                placeholder="What did you build/solve?"
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm"
              />
            </div>
            <div className="md:col-span-1">
              <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 block">Hours</label>
              <input 
                type="number" step="0.1" min="0"
                value={newDuration} onChange={(e) => setNewDuration(e.target.value)}
                placeholder="e.g. 1.5"
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm font-mono"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end mt-1">
            <div className="md:col-span-3">
              <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 block">Notes (Optional)</label>
              <input 
                value={newNotes} onChange={(e) => setNewNotes(e.target.value)}
                placeholder="Key takeaways or patterns..."
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm"
              />
            </div>
            <div className="md:col-span-1">
              <button 
                onClick={handleAddRecord}
                disabled={!newTopic || !newTask || !newDuration}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Record
              </button>
            </div>
          </div>
        </div>

        {/* High-Level Metrics */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 rounded-xl p-5 flex items-center justify-between shadow-sm flex-1">
             <div>
               <div className="text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-1">Total DSA Hours</div>
               <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">{stats.dsaHours.toFixed(1)}h</div>
             </div>
             <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
               <Code2 size={24} />
             </div>
          </div>
          <div className="bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-100 dark:border-cyan-500/20 rounded-xl p-5 flex items-center justify-between shadow-sm flex-1">
             <div>
               <div className="text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-1">Total Tech Hours</div>
               <div className="text-3xl font-bold text-cyan-700 dark:text-cyan-300">{stats.techHours.toFixed(1)}h</div>
             </div>
             <div className="w-12 h-12 rounded-full bg-cyan-100 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
               <Layers size={24} />
             </div>
          </div>
        </div>

      </div>

      {/* Middle Section: Topic Distribution Chart */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm w-full h-[300px] flex flex-col">
        <h3 className="font-semibold text-zinc-900 dark:text-white mb-6">Time Invested by Topic</h3>
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart accessibilityLayer={false} id="topic-bar" data={stats.topicChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke={isDark ? "#27272a" : "#e4e4e7"} vertical={false} />
              <XAxis key="xaxis" dataKey="name" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <RechartsTooltip key="tooltip" content={<CustomTooltip />} cursor={{ fill: isDark ? '#27272a' : '#f4f4f5' }} />
              <Bar key="bar" dataKey="hours" radius={[4, 4, 0, 0]} maxBarSize={60}>
                {stats.topicChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.type === 'DSA Practice' ? '#10b981' : '#06b6d4'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section: Records List */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm flex flex-col">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-50/50 dark:bg-zinc-950/50">
          <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
            <BookOpen size={18} className="text-indigo-500" />
            Study History
          </h3>
          <div className="flex bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg p-1">
            {["All", "DSA Practice", "Tech & Frameworks"].map(opt => (
              <button 
                key={opt}
                onClick={() => handleFilterChange(opt)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filter === opt 
                    ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm' 
                    : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider bg-white dark:bg-zinc-900">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Topic</th>
                <th className="p-4 font-medium">Task</th>
                <th className="p-4 font-medium text-right">Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/50 text-sm bg-white dark:bg-zinc-900">
              {paginatedRecords.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-zinc-500 dark:text-zinc-400 italic">
                    No records found.
                  </td>
                </tr>
              ) : paginatedRecords.map((record) => (
                <tr key={record.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="p-4 whitespace-nowrap text-zinc-500 dark:text-zinc-400">
                    {record.date}
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      record.type === 'DSA Practice' 
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' 
                        : 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400'
                    }`}>
                      {record.type}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-zinc-900 dark:text-white">
                    {record.topic}
                  </td>
                  <td className="p-4 text-zinc-600 dark:text-zinc-300 max-w-xs truncate" title={record.notes}>
                    <div className="font-medium text-zinc-900 dark:text-white">{record.task}</div>
                    {record.notes && <div className="text-xs text-zinc-500 truncate mt-0.5">{record.notes}</div>}
                  </td>
                  <td className="p-4 text-right font-mono text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                    {record.duration}h
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-50/50 dark:bg-zinc-950/50">
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Showing {paginatedRecords.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredRecords.length)} of {filteredRecords.length} entries
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 px-2">
              Page {currentPage} of {totalPages || 1}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
