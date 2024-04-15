import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {}, // Initially, no user is logged in
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
      localStorage.setItem(
        'accessToken',
        JSON.stringify(action.payload.accessToken)
      );
      localStorage.setItem(
        'refreshToken',
        JSON.stringify(action.payload.refreshToken)
      );
    },
    clearUser(state) {
      state.user = {};
    },
  },
});

export const { setUser, clearUser } = loginSlice.actions;

export default loginSlice.reducer;
