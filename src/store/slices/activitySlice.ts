import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Activity {
  id: number;
  date: string;
  type: string;
  topic: string;
  task: string;
  duration: string;
}

interface ActivityState {
  activities: Activity[];
}

const INITIAL_ACTIVITIES: Activity[] = [
  { id: 1, date: "Today, 14:30", type: "Tech & Frameworks Study", topic: "React & Node.js API", task: "Built AI Agent ReAct Loop", duration: "2h 30m" },
  { id: 2, date: "Yesterday, 10:00", type: "DSA Practice", topic: "Sliding Window", task: "Longest Substring", duration: "1h 15m" },
  { id: 3, date: "Apr 17, 18:00", type: "YouTube Content", topic: "Next.js Tutorial", task: "Recorded & Edited Video", duration: "3h 00m" },
  { id: 4, date: "Apr 16, 09:00", type: "Project Build", topic: "Docker / DevOps", task: "Dockerize Backend API", duration: "1h 30m" },
  { id: 5, date: "Apr 15, 20:00", type: "DSA Practice", topic: "Graphs", task: "Number of Islands", duration: "2h 00m" },
  { id: 6, date: "Apr 14, 15:30", type: "Tech & Frameworks Study", topic: "Node / Backend", task: "Express Auth Middleware", duration: "3h 00m" },
  { id: 7, date: "Apr 13, 07:30", type: "Fitness", topic: "Gym", task: "Push Day", duration: "1h 30m" },
  { id: 8, date: "Apr 12, 19:00", type: "DSA Practice", topic: "Dynamic Programming", task: "Climbing Stairs", duration: "1h 00m" },
  { id: 9, date: "Apr 11, 14:00", type: "Tech & Frameworks Study", topic: "React / Next.js", task: "Zustand State Management", duration: "2h 30m" },
  { id: 10, date: "Apr 10, 21:00", type: "DSA Practice", topic: "Trees", task: "Invert Binary Tree", duration: "1h 00m" },
  { id: 11, date: "Apr 09, 10:00", type: "Project Build", topic: "CI/CD Pipeline", task: "GitHub Actions setup", duration: "3h 00m" },
  { id: 12, date: "Apr 08, 16:00", type: "DSA Practice", topic: "Two Pointers", task: "Valid Palindrome", duration: "0h 30m" },
];

const initialState: ActivityState = {
  activities: INITIAL_ACTIVITIES,
};

export const activitySlice = createSlice({
  name: 'activity',
  initialState,
  reducers: {
    addActivity: (state, action: PayloadAction<Activity>) => {
      state.activities.unshift(action.payload);
    },
    removeActivity: (state, action: PayloadAction<number>) => {
      state.activities = state.activities.filter(a => a.id !== action.payload);
    }
  },
});

export const { addActivity, removeActivity } = activitySlice.actions;
export default activitySlice.reducer;