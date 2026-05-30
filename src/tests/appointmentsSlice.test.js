import appointmentsReducer, {addAppointment, deleteAppointment, updateAppointment} from '../store/slices/appointmentsSlice';

describe('appointmentsSlice', () => {
  const initialState = { appointments: [] };

  const mockAppointment = {
    id: '123',
    patientName: 'Laura García',
    date: '2026-06-01',
    time: '10:00',
    reason: 'Control de peso',
    status: 'pendiente',
  };

  it('debe retornar el estado inicial', () => {
    expect(appointmentsReducer(undefined, {})).toEqual(initialState);
  });

  it('debe agregar una cita correctamente', () => {
    const state = appointmentsReducer(initialState, addAppointment(mockAppointment));
    expect(state.appointments).toHaveLength(1);
    expect(state.appointments[0].patientName).toBe('Laura García');
  });

  it('debe eliminar una cita correctamente', () => {
    const stateWithOne = { appointments: [mockAppointment] };
    const state = appointmentsReducer(stateWithOne, deleteAppointment('123'));
    expect(state.appointments).toHaveLength(0);
  });

  it('debe actualizar el status de una cita', () => {
    const stateWithOne = { appointments: [mockAppointment] };
    const updated = { ...mockAppointment, status: 'completada' };
    const state = appointmentsReducer(stateWithOne, updateAppointment(updated));
    expect(state.appointments[0].status).toBe('completada');
  });
});