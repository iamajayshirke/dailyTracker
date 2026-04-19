import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../config/firebase";
export interface Allocation {
  name: string;
  hours: number;
  color: string;
}

export interface TimelineItem {
  id: string;
  time: string;
  task: string;
  category: string;
  duration: string;
}

interface ScheduleState {
  timelines: Record<string, TimelineItem[]>;
  loading: boolean;
  error: string | null;
}

const INITIAL_TIMELINE: TimelineItem[] = [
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

const today = new Date().toLocaleDateString("en-CA");

const initialState: ScheduleState = {
  timelines: {},
  loading: false,
  error: null,
};

// The Thunk: Handling the "Serverless" async logic
export const fetchTimeline = createAsyncThunk(
  "schedule/fetchTimeline",
  async (
    { uid, dateStr }: { uid: string; dateStr: string },
    { rejectWithValue },
  ) => {
    try {
      console.log("Fetch Timelines")
      const docRef = doc(db, "users", uid, "schedules", dateStr);
      const docSnap = await getDoc(docRef);
      console.log(docSnap,"Doc Snap")
      if (docSnap.exists()) {
        return docSnap.data().items as TimelineItem[];
      }
      return []; // Return empty if no schedule found
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

export const scheduleSlice = createSlice({
  name: "schedule",
  initialState,
  reducers: {
    updateTimelines: (
      state,
      action: PayloadAction<{ dateStr: string; timeline: TimelineItem[] }>,
    ) => {
      state.timelines[action.payload.dateStr] = action.payload.timeline;
    },
  },
  extraReducers: (builder) => {
    builder
      // 1. LOADING: Triggered when fetch starts
      .addCase(fetchTimeline.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // 2. SUCCESS: Triggered when data is retrieved
      .addCase(fetchTimeline.fulfilled, (state, action) => {
        state.loading = false;
        // We use action.meta.arg to get the dateStr passed to the thunk
        const dateStr = action.meta.arg.dateStr;
        state.timelines[dateStr] = action.payload;
      })
      // 3. ERROR: Triggered if Firestore fails (e.g., Permission Denied)
      .addCase(fetchTimeline.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { updateTimelines } = scheduleSlice.actions;
export default scheduleSlice.reducer;
