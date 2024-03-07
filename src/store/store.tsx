import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { employeesApi } from 'apis/Employee/EmployeeApi';
import { loginApi } from 'apis/Login/LoginApi';
import { servicesApi } from 'apis/Service/serviceApi';
import loginReducer from 'reducers/loginReducer';
import FormFieldReducer from 'reducers/appReducers/Setting/FormFieldReducer/FormFieldReducer';
const store = configureStore({
  reducer: {
    [servicesApi.reducerPath]: servicesApi.reducer,
    [loginApi.reducerPath]: loginApi.reducer,
    [employeesApi.reducerPath]: employeesApi.reducer,
    login: loginReducer,
    formField: FormFieldReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      servicesApi.middleware,
      loginApi.middleware,
      employeesApi.middleware
    ),
});
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
