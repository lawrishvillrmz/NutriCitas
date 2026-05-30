import { configureStore } from '@reduxjs/toolkit';
import appointmentsReducer from './slices/appointmentsSlice';
import foodReducer from './slices/foodSlice';
import uiReducer from './slices/uiSlice';

const store = configureStore({
  reducer: {
    appointments: appointmentsReducer,
    food: foodReducer,
    ui: uiReducer,
  },
});

export default store;