// src/app/store.ts
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers'; // Combine your reducers here

const store = configureStore({
  reducer: rootReducer,
  // Other middleware configurations can be added here
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
