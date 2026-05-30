import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  appointments: [],
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addAppointment: (state, action) => {
      state.appointments.push(action.payload);
    },
    deleteAppointment: (state, action) => {
      state.appointments = state.appointments.filter(
        (apt) => apt.id !== action.payload
      );
    },
    updateAppointment: (state, action) => {
      const index = state.appointments.findIndex(
        (apt) => apt.id === action.payload.id
      );
      if (index !== -1) {
        state.appointments[index] = action.payload;
      }
    },
  },
});

export const { addAppointment, deleteAppointment, updateAppointment } =
  appointmentsSlice.actions;
export default appointmentsSlice.reducer;