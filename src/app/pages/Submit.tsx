import { useState } from "react";
import { Code2, Play, CheckCircle2, LayoutTemplate, List, ChevronLeft, ChevronRight } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addActivity } from "../../store/slices/activitySlice";

const ACTIVITY_TYPES = ["Tech & Frameworks Study", "DSA Practice", "Project Build", "YouTube Content", "Fitness"];

export function Submit() {
  const dispatch = useAppDispatch();
  const activities = useAppSelector((state) => state.activity.activities);

  const [activityType, setActivityType] = useState("Tech & Frameworks Study");
  const [topic, setTopic] = useState("React & Node.js API");
  const [task, setTask] = useState("Built basic LLM ReAct Loop");
  const [duration, setDuration] = useState("2h 30m");
  const [focus, setFocus] = useState("⭐️⭐⭐⭐⭐ (High)");
  const [notes, setNotes] = useState("Handling the tool call loop required careful management of the context window. Need to implement memory pruning next.");
  const [code, setCode] = useState(
    `// AI Agent - Basic ReAct Loop Implementation
class SimpleAgent {
    constructor(llm, tools) {
        this.llm = llm;
        this.tools = tools;
        this.memory = [];
    }

    async run(task) {
        this.memory.push({ role: 'user', content: task });
        
        while (true) {
            const response = await this.llm.generate(this.memory);
            this.memory.push({ role: 'assistant', content: response.text });
            
            if (response.isFinalAnswer) {
                return response.text;
            }
            
            if (response.toolCall) {
                const tool = this.tools[response.toolCall.name];
                const result = await tool.execute(response.toolCall.args);
                this.memory.push({ role: 'system', content: \`Tool Result: \${result}\` });
            }
        }
    }
}`
  );

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const handleLogActivity = () => {
    if (!task || !duration) return;
    const newActivity = {
      id: Date.now(),
      date: "Just Now",
      type: activityType,
      topic: topic || "-",
      task: task,
      duration: duration
    };
    dispatch(addActivity(newActivity));
    
    // Reset inputs for convenience
    setTask("");
    setDuration("");
    setNotes("");
    setCurrentPage(1); // Jump to first page to see the new entry
  };

  const totalPages = Math.ceil(activities.length / ITEMS_PER_PAGE);
  const paginatedActivities = activities.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 flex flex-col gap-8 w-full h-full">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Log Activity & Code</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Record your study sessions, project builds, and other daily activities.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        
        {/* Left Column: Form Details */}
        <section className="w-full lg:w-1/3 flex flex-col gap-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col gap-5 relative">
            <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2 mb-2">
              <LayoutTemplate size={16} className="text-indigo-600 dark:text-indigo-400" />
              Session Details
            </h3>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Activity Type
              </label>
              <select 
                value={activityType}
                onChange={(e) => setActivityType(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm appearance-none cursor-pointer"
              >
                {ACTIVITY_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>

            {(activityType.includes("Study") || activityType === "DSA Practice" || activityType === "Project Build") && (
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {activityType === "DSA Practice" ? "DSA Pattern / Topic" : "Framework, Language, or Tech"}
                </label>
                <input 
                  type="text" 
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
                  placeholder={activityType === "DSA Practice" ? "e.g. Sliding Window, Graphs" : "e.g. React, Node.js, Docker, Next.js"}
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Task / Title
              </label>
              <input 
                type="text" 
                value={task}
                onChange={(e) => setTask(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
                placeholder="What did you work on?"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1 flex flex-col gap-1.5">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Duration
                </label>
                <input 
                  type="text" 
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
                  placeholder="e.g. 1h 30m"
                />
              </div>
              <div className="flex-1 flex flex-col gap-1.5">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Focus Score
                </label>
                <select 
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm appearance-none cursor-pointer"
                >
                  <option>⭐️⭐⭐⭐⭐ (High)</option>
                  <option>⭐️⭐⭐⭐ (Good)</option>
                  <option>⭐️⭐⭐ (Average)</option>
                  <option>⭐️⭐ (Low)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mt-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Key Learnings & Notes
              </label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-3 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm min-h-[100px] resize-none"
                placeholder="What insights did you gain? What blockers did you face?"
              />
            </div>
          </div>
        </section>

        {/* Right Column: Code Editor */}
        <section className="w-full lg:w-2/3 flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden min-h-[500px] lg:min-h-0">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              <Code2 size={16} className="text-indigo-600 dark:text-indigo-400" />
              agent_loop.js
            </div>
            <div className="flex gap-3">
               <button className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors px-2 py-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800">
                  Format
               </button>
            </div>
          </div>

          <div className="flex-1 relative flex bg-zinc-950 text-zinc-50">
             {/* Line Numbers */}
             <div className="w-12 border-r border-zinc-800 flex flex-col items-end py-4 pr-3 font-mono text-[13px] text-zinc-600 select-none bg-zinc-950">
               {code.split('\n').map((_, i) => (
                 <div key={i} className="h-6 leading-6">{i + 1}</div>
               ))}
             </div>
             
             {/* Textarea */}
             <textarea 
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 bg-transparent p-4 font-mono text-[13px] text-zinc-300 focus:outline-none resize-none leading-6 whitespace-pre custom-scrollbar"
                spellCheck={false}
             />
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex justify-end gap-3">
            <button className="px-5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors flex items-center gap-2">
              <Play size={16} />
              Run Snippet
            </button>
            <button 
              onClick={handleLogActivity}
              className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors flex items-center gap-2 shadow-sm"
            >
              <CheckCircle2 size={16} />
              Log Activity
            </button>
          </div>
        </section>
      </div>

      {/* Bottom Section: Previous Activity Logs */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm flex flex-col">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-950/50">
          <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
            <List size={18} className="text-indigo-500" />
            Previous Activities
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider bg-white dark:bg-zinc-900">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Topic</th>
                <th className="p-4 font-medium">Task</th>
                <th className="p-4 font-medium text-right">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/50 text-sm bg-white dark:bg-zinc-900">
              {paginatedActivities.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-zinc-500 dark:text-zinc-400 italic">
                    No activities logged yet.
                  </td>
                </tr>
              ) : paginatedActivities.map((record) => (
                <tr key={record.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="p-4 whitespace-nowrap text-zinc-500 dark:text-zinc-400">
                    {record.date}
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      record.type.includes('DSA') ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 
                      record.type.includes('Tech') || record.type.includes('Project') ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400' :
                      record.type.includes('YouTube') ? 'bg-pink-50 text-pink-700 dark:bg-pink-500/10 dark:text-pink-400' :
                      'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                    }`}>
                      {record.type}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-zinc-900 dark:text-white">
                    {record.topic}
                  </td>
                  <td className="p-4 text-zinc-600 dark:text-zinc-300">
                    {record.task}
                  </td>
                  <td className="p-4 text-right font-mono text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                    {record.duration}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-50/50 dark:bg-zinc-950/50">
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Showing {paginatedActivities.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0} to {Math.min(currentPage * ITEMS_PER_PAGE, activities.length)} of {activities.length} entries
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
