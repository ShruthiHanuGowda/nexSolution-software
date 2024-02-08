// src/app/store.ts
import { configureStore } from '@reduxjs/toolkit';
// import rootReducer from '../reducers'; // Combine your reducers here
import { servicesApi } from 'apis/Service/serviceApi';
import { loginApi } from 'apis/Login/LoginApi';
import loginReducer from 'reducers/loginReducer';
import { setupListeners } from '@reduxjs/toolkit/query';

const store = configureStore({
  reducer: {
    [servicesApi.reducerPath]: servicesApi.reducer,
    [loginApi.reducerPath]: loginApi.reducer,
    login: loginReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(servicesApi.middleware, loginApi.middleware),
  // Other middleware configurations can be added here
});
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
