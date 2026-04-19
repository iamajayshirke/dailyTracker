import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface StudyRecord {
  id: number;
  date: string;
  type: string;
  topic: string;
  task: string;
  duration: number;
  notes: string;
}

interface StudyState {
  records: StudyRecord[];
}

const INITIAL_RECORDS: StudyRecord[] = [
  { id: 1, date: 'Today', type: 'Tech & Frameworks', topic: 'React / Next.js', task: 'Built AI Agent ReAct Loop', duration: 2.5, notes: 'Handling tool calls context window.' },
  { id: 2, date: 'Yesterday', type: 'DSA Practice', topic: 'LRU Cache', task: 'LeetCode 146', duration: 1.5, notes: 'Used Map to preserve insertion order.' },
  { id: 3, date: 'Apr 17', type: 'Tech & Frameworks', topic: 'Docker / DevOps', task: 'Dockerize Backend API', duration: 2, notes: 'Multi-stage builds optimized size.' },
  { id: 4, date: 'Apr 16', type: 'DSA Practice', topic: 'Sliding Window', task: 'Longest Substring', duration: 2, notes: 'Keep track of char counts in hash map.' },
  { id: 5, date: 'Apr 15', type: 'Tech & Frameworks', topic: 'Node / Backend', task: 'Express Auth Middleware', duration: 3, notes: 'JWT token rotation implementation.' },
  { id: 6, date: 'Apr 14', type: 'DSA Practice', topic: 'Graphs', task: 'Number of Islands', duration: 1.5, notes: 'BFS vs DFS tradeoffs.' },
  { id: 7, date: 'Apr 13', type: 'Tech & Frameworks', topic: 'React / Next.js', task: 'Server Actions', duration: 2, notes: 'Replacing API routes with actions.' },
  { id: 8, date: 'Apr 12', type: 'DSA Practice', topic: 'Dynamic Programming', task: 'Climbing Stairs', duration: 1, notes: 'Memoization approach.' },
  { id: 9, date: 'Apr 11', type: 'Tech & Frameworks', topic: 'React / Next.js', task: 'Zustand State Management', duration: 2.5, notes: 'Setup global store.' },
  { id: 10, date: 'Apr 10', type: 'DSA Practice', topic: 'Trees', task: 'Invert Binary Tree', duration: 1, notes: 'Recursive approach is clean.' },
  { id: 11, date: 'Apr 09', type: 'Tech & Frameworks', topic: 'Docker / DevOps', task: 'CI/CD Pipeline', duration: 3, notes: 'GitHub Actions setup.' },
  { id: 12, date: 'Apr 08', type: 'DSA Practice', topic: 'Two Pointers', task: 'Valid Palindrome', duration: 0.5, notes: 'Edge cases with non-alphanumeric.' },
  { id: 13, date: 'Apr 07', type: 'Tech & Frameworks', topic: 'Node / Backend', task: 'PostgreSQL Setup', duration: 2, notes: 'Prisma ORM integration.' },
  { id: 14, date: 'Apr 06', type: 'DSA Practice', topic: 'Binary Search', task: 'Find Minimum in Rotated Array', duration: 1.5, notes: 'Identifying sorted halves.' },
  { id: 15, date: 'Apr 05', type: 'Tech & Frameworks', topic: 'React / Next.js', task: 'Tailwind UI Polish', duration: 2, notes: 'Dark mode and responsive grids.' },
];

const initialState: StudyState = {
  records: INITIAL_RECORDS,
};

export const studySlice = createSlice({
  name: 'study',
  initialState,
  reducers: {
    addStudyRecord: (state, action: PayloadAction<StudyRecord>) => {
      state.records.unshift(action.payload);
    },
    removeStudyRecord: (state, action: PayloadAction<number>) => {
      state.records = state.records.filter(r => r.id !== action.payload);
    }
  },
});

export const { addStudyRecord, removeStudyRecord } = studySlice.actions;
export default studySlice.reducer;