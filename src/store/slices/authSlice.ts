import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  uid: string;         // Essential for Firestore document paths
  name: string | null;
  email: string | null;
  photoURL?: string | null;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
    }
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;