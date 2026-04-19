import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts";
import { useTheme } from "next-themes";
import {
  Calendar as CalendarIcon,
  Clock,
  ChevronRight,
  ChevronLeft,
  Edit2,
  Check,
  Plus,
  Trash2,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchTimeline, updateTimelines } from "../../store/slices/scheduleSlice";
import { doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../../config/firebase";

const INITIAL_ALLOCATION = [
  { name: "Sleep", hours: 7, color: "#6366f1" }, // Indigo
  { name: "Office Work", hours: 8, color: "#3b82f6" }, // Blue
  { name: "YouTube Edit", hours: 2.5, color: "#ec4899" }, // Pink
  { name: "DSA Practice", hours: 1.5, color: "#10b981" }, // Emerald
  { name: "Tech & Frameworks", hours: 2, color: "#06b6d4" }, // Cyan
  { name: "Gym", hours: 1.5, color: "#f59e0b" }, // Amber
  { name: "Meals & Free", hours: 1.5, color: "#8b5cf6" }, // Purple
];

const INITIAL_TIMELINE = [
  {
    id: "1",
    time: "07:00",
    task: "Wake up & Prep",
    category: "Meals & Free",
    duration: "30m",
  },
  {
    id: "2",
    time: "07:30",
    task: "Gym & Workout",
    category: "Gym",
    duration: "1h 30m",
  },
  {
    id: "3",
    time: "09:00",
    task: "Office Deep Work",
    category: "Office Work",
    duration: "4h",
  },
  {
    id: "4",
    time: "13:00",
    task: "Lunch Break",
    category: "Meals & Free",
    duration: "1h",
  },
  {
    id: "5",
    time: "14:00",
    task: "Office Meetings",
    category: "Office Work",
    duration: "4h",
  },
  {
    id: "6",
    time: "18:00",
    task: "YouTube Editing",
    category: "YouTube Edit",
    duration: "2h 30m",
  },
  {
    id: "7",
    time: "20:30",
    task: "LeetCode / Patterns",
    category: "DSA Practice",
    duration: "1h 30m",
  },
  {
    id: "8",
    time: "22:00",
    task: "React / Node / Docker",
    category: "Tech & Frameworks",
    duration: "2h",
  },
  { id: "9", time: "00:00", task: "Sleep", category: "Sleep", duration: "7h" },
];

function parseDuration(durationStr: string) {
  let hours = 0;
  const hMatch = durationStr.match(/(\d+)\s*h/i);
  const mMatch = durationStr.match(/(\d+)\s*m/i);
  if (hMatch) hours += parseInt(hMatch[1], 10);
  if (mMatch) hours += parseInt(mMatch[1], 10) / 60;
  if (!hMatch && !mMatch && !isNaN(parseFloat(durationStr))) {
    hours += parseFloat(durationStr);
  }
  return hours || 0;
}

export function Schedule() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Generate mock 30 days
  const today = new Date();
  const todayStr = today.toLocaleDateString("en-CA");
  const user = useAppSelector((state) => state.auth.user);
  const [selectedDateStr, setSelectedDateStr] = useState(todayStr);
  const timelines = useAppSelector((state) => state.schedule.timelines);
  const dispatch = useAppDispatch();
  const [isEditingTimeline, setIsEditingTimeline] = useState(false);

  useEffect(() => {
  if (user?.uid && selectedDateStr) {
    // We dispatch the thunk once to handle the initial "Loading" state
    dispatch(fetchTimeline({ uid: user.uid, dateStr: selectedDateStr }));
  }
}, [selectedDateStr, user?.uid]);

  useEffect(() => {
    if (!user?.uid || !selectedDateStr) return;

    const docRef = doc(db, "users", user.uid, "schedules", selectedDateStr);

    const unsubscribe = onSnapshot(docRef, (docSnap: any) => {
      if (docSnap.exists()) {
        // Update Redux with data from Firestore
        dispatch(
          updateTimelines({
            dateStr: selectedDateStr,
            timeline: docSnap.data().items,
          }),
        );
      }
    });

    return () => unsubscribe();
  }, [user?.uid, selectedDateStr, dispatch]);

  const saveToFirestore = async (dateStr: string, timeline: any[]) => {
    if (!user?.uid) return;

    const docRef = doc(db, "users", user.uid, "schedules", dateStr);
    await setDoc(
      docRef,
      {
        items: timeline,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  };

  const days = Array.from({ length: 30 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return {
      date: d,
      dateStr: d.toLocaleDateString("en-CA"),
      isToday: i === 0,
      planned: true,
      type: i % 7 === 6 || i % 7 === 0 ? "Rest Day" : "Perfect Day",
    };
  });

  const handleDayClick = async (dateStr: string, type: string) => {
    setSelectedDateStr(dateStr);
    setIsEditingTimeline(false); // Reset edit mode on date change
    if (!timelines[dateStr]) {
      // If it's a rest day, create a lighter template by removing office work
      const template =
        type === "Rest Day"
          ? INITIAL_TIMELINE.filter((t) => t.category !== "Office Work")
          : [...INITIAL_TIMELINE];

      await saveToFirestore(dateStr, template);
    }
  };

  const activeTimeline = timelines[selectedDateStr] || [];

  // Dynamically calculate pie chart allocations based on active timeline
  const dynamicAllocations = INITIAL_ALLOCATION.map((baseAlloc) => {
    const hours = activeTimeline
      .filter((t) => t.category === baseAlloc.name)
      .reduce((acc, curr) => acc + parseDuration(curr.duration), 0);
    return { ...baseAlloc, hours: Number(hours.toFixed(2)) };
  }).filter((a) => a.hours > 0);

  const totalAllocatedHours = dynamicAllocations.reduce(
    (acc, curr) => acc + curr.hours,
    0,
  );

  const handleTimelineChange = (id: string, field: string, value: string) => {
    const updated = activeTimeline.map((item) =>
      item.id === id ? { ...item, [field]: value } : item,
    );
    dispatch(updateTimelines({ dateStr: selectedDateStr, timeline: updated }));
  };

  const handleAddTimelineItem = () => {
    const newItem = {
      id: Date.now().toString(),
      time: "00:00",
      task: "New Task",
      category: "Meals & Free",
      duration: "1h",
    };
    dispatch(
      updateTimelines({
        dateStr: selectedDateStr,
        timeline: [...activeTimeline, newItem],
      }),
    );
  };

  const handleRemoveTimelineItem = (id: string) => {
    dispatch(
      updateTimelines({
        dateStr: selectedDateStr,
        timeline: activeTimeline.filter((item) => item.id !== id),
      }),
    );
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2.5 rounded-lg shadow-lg">
          <div className="flex items-center gap-2 text-sm">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: payload[0].payload.color }}
            />
            <span className="font-medium text-zinc-900 dark:text-white">
              {payload[0].name}
            </span>
            <span className="text-zinc-500 dark:text-zinc-400 ml-2">
              {payload[0].value} hrs
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  // Format the display title for the timeline
  const displayDateTitle =
    selectedDateStr === todayStr
      ? "Today's Routine"
      : days
          .find((d) => d.dateStr === selectedDateStr)
          ?.date.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          }) || selectedDateStr;

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 flex flex-col gap-8 w-full h-full">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Schedule & Activities
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Design your perfect day, adjust your routine, and project it 30 days
          in advance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Col: 24h Breakdown */}
        <div className="lg:col-span-1 flex flex-col gap-6 sticky top-0">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-zinc-900 dark:text-white">
                Time Allocation
              </h3>
              <span
                className={`text-xs font-bold ${totalAllocatedHours > 24 ? "text-rose-500" : "text-zinc-400"}`}
              >
                {totalAllocatedHours} / 24h
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
              Distribution for {displayDateTitle}
            </p>

            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart accessibilityLayer={false} id="daily-alloc-pie">
                  <Pie
                    key="pie"
                    data={dynamicAllocations}
                    dataKey="hours"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={90}
                    paddingAngle={3}
                  >
                    {dynamicAllocations.map((entry, index) => (
                      <Cell
                        key={`alloc-cell-${index}`}
                        fill={entry.color}
                        stroke="transparent"
                      />
                    ))}
                  </Pie>
                  <RechartsTooltip key="tooltip" content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-col gap-3 mt-4">
              {dynamicAllocations.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 text-xs"
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span
                    className="text-zinc-700 dark:text-zinc-300 truncate"
                    title={item.name}
                  >
                    {item.name}
                  </span>
                  <span className="text-zinc-400 dark:text-zinc-500 ml-auto font-mono">
                    {item.hours}h
                  </span>
                </div>
              ))}
              {dynamicAllocations.length === 0 && (
                <div className="text-center text-sm text-zinc-500 py-4">
                  No activities scheduled.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Middle Col: Daily Timeline */}
        <div className="lg:col-span-1 flex flex-col">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm flex-1">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <Clock size={18} className="text-indigo-500" />
                {displayDateTitle}
              </h3>
              <button
                onClick={() => setIsEditingTimeline(!isEditingTimeline)}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
                  isEditingTimeline
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }`}
              >
                {isEditingTimeline ? (
                  <>
                    <Check onClick={()=> saveToFirestore(selectedDateStr, activeTimeline)} size={14} /> Save
                  </>
                ) : (
                  <>
                    <Edit2 size={14} /> Edit
                  </>
                )}
              </button>
            </div>

            {!isEditingTimeline ? (
              <div className="relative border-l-2 border-zinc-100 dark:border-zinc-800/80 ml-3 pl-5 space-y-6">
                {activeTimeline.length === 0 && (
                  <div className="text-sm text-zinc-500 dark:text-zinc-400 italic py-4">
                    Nothing planned for this day yet. Click Edit to add tasks.
                  </div>
                )}
                {activeTimeline.map((item) => {
                  const colorObj = INITIAL_ALLOCATION.find(
                    (c) => c.name === item.category,
                  );
                  const colorHex = colorObj ? colorObj.color : "#a1a1aa";

                  return (
                    <div key={item.id} className="relative group">
                      {/* Timeline Dot */}
                      <div
                        className="absolute -left-[27px] w-3 h-3 rounded-full border-2 border-white dark:border-zinc-900 group-hover:scale-125 transition-transform"
                        style={{ backgroundColor: colorHex }}
                      />

                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 font-mono mb-1">
                          {item.time}{" "}
                          <span className="font-normal opacity-70">
                            ({item.duration})
                          </span>
                        </span>
                        <span className="text-sm font-medium text-zinc-900 dark:text-white">
                          {item.task}
                        </span>
                        <span
                          className="text-xs mt-1 px-2 py-0.5 rounded-md w-fit bg-opacity-10 dark:bg-opacity-20 font-medium"
                          style={{
                            color: colorHex,
                            backgroundColor: `${colorHex}15`,
                          }}
                        >
                          {item.category}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {activeTimeline.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-950/50 flex flex-col gap-2 relative group"
                  >
                    <button
                      onClick={() => handleRemoveTimelineItem(item.id)}
                      className="absolute -right-2 -top-2 w-6 h-6 bg-rose-100 dark:bg-rose-900 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-sm"
                      title="Remove block"
                    >
                      <Trash2 size={12} />
                    </button>
                    <div className="flex gap-2">
                      <input
                        className="w-20 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-2 py-1.5 text-xs text-zinc-900 dark:text-white font-mono focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        value={item.time}
                        onChange={(e) =>
                          handleTimelineChange(item.id, "time", e.target.value)
                        }
                        placeholder="00:00"
                      />
                      <input
                        className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-2 py-1.5 text-xs text-zinc-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        value={item.task}
                        onChange={(e) =>
                          handleTimelineChange(item.id, "task", e.target.value)
                        }
                        placeholder="Task Name"
                      />
                    </div>
                    <div className="flex gap-2">
                      <select
                        className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-2 py-1.5 text-xs text-zinc-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        value={item.category}
                        onChange={(e) =>
                          handleTimelineChange(
                            item.id,
                            "category",
                            e.target.value,
                          )
                        }
                      >
                        {INITIAL_ALLOCATION.map((a) => (
                          <option key={a.name} value={a.name}>
                            {a.name}
                          </option>
                        ))}
                      </select>
                      <input
                        className="w-20 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-2 py-1.5 text-xs text-zinc-900 dark:text-white font-mono focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        value={item.duration}
                        onChange={(e) =>
                          handleTimelineChange(
                            item.id,
                            "duration",
                            e.target.value,
                          )
                        }
                        placeholder="1h 30m"
                      />
                    </div>
                  </div>
                ))}
                <button
                  onClick={handleAddTimelineItem}
                  className="w-full py-2.5 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg text-sm text-zinc-500 dark:text-zinc-400 font-medium hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:text-indigo-600 transition-all flex items-center justify-center gap-2"
                >
                  <Plus size={16} /> Add Time Block
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: 30-Day Outlook */}
        <div className="lg:col-span-1 flex flex-col">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <CalendarIcon size={18} className="text-indigo-500" />
                30-Day Planner
              </h3>
              <div className="flex gap-1">
                <button className="p-1 rounded text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <ChevronLeft size={16} />
                </button>
                <button className="p-1 rounded text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 w-full">
              {days.map((dayObj, i) => {
                const isSelected = dayObj.dateStr === selectedDateStr;

                return (
                  <div
                    key={i}
                    onClick={() => handleDayClick(dayObj.dateStr, dayObj.type)}
                    title={`${dayObj.date.toLocaleDateString()} - ${dayObj.type}`}
                    className={`
                      aspect-square rounded-lg border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer relative overflow-hidden
                      ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 ring-2 ring-indigo-500/40 ring-offset-1 dark:ring-offset-zinc-900 z-10 scale-105 shadow-sm"
                          : dayObj.isToday
                            ? "border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-500/5 hover:border-indigo-400"
                            : dayObj.type === "Rest Day"
                              ? "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700"
                              : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-zinc-50 dark:hover:bg-zinc-700"
                      }
                    `}
                  >
                    <span
                      className={`text-[10px] font-medium ${isSelected ? "text-indigo-600 dark:text-indigo-400" : dayObj.isToday ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-500 dark:text-zinc-400"}`}
                    >
                      {dayObj.date.toLocaleDateString("en-US", {
                        weekday: "short",
                      })}
                    </span>
                    <span
                      className={`text-sm font-bold ${isSelected ? "text-indigo-700 dark:text-indigo-300" : dayObj.isToday ? "text-indigo-700 dark:text-indigo-300" : "text-zinc-900 dark:text-white"}`}
                    >
                      {dayObj.date.getDate()}
                    </span>

                    {/* Indicators (mock) */}
                    <div className="flex gap-0.5 mt-0.5">
                      {dayObj.type !== "Rest Day" && (
                        <>
                          <div className="w-1 h-1 rounded-full bg-blue-500 opacity-80" />
                          <div className="w-1 h-1 rounded-full bg-pink-500 opacity-80" />
                          <div className="w-1 h-1 rounded-full bg-emerald-500 opacity-80" />
                        </>
                      )}
                      {dayObj.type === "Rest Day" && (
                        <div className="w-1 h-1 rounded-full bg-zinc-400 opacity-80" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-indigo-500" /> Focus
                Days (26)
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-zinc-400" /> Rest Days
                (4)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
