// src/app/reducers.ts
import { combineReducers } from '@reduxjs/toolkit';
import { servicesApi } from '../apis';

const rootReducer = combineReducers({
  [servicesApi.reducerPath]: servicesApi.reducer,
});

export default rootReducer;
