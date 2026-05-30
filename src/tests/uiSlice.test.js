import uiReducer, {setActiveTab, setNotification, clearNotification} from '../store/slices/uiSlice';

describe('uiSlice', () => {
  const initialState = { activeTab: 'home', notification: null };

  it('debe retornar el estado inicial', () => {
    expect(uiReducer(undefined, {})).toEqual(initialState);
  });

  it('debe cambiar el tab activo', () => {
    const state = uiReducer(initialState, setActiveTab('agenda'));
    expect(state.activeTab).toBe('agenda');
  });

  it('debe establecer una notificación', () => {
    const notification = { type: 'success', message: 'Cita agendada' };
    const state = uiReducer(initialState, setNotification(notification));
    expect(state.notification).toEqual(notification);
  });

  it('debe limpiar la notificación', () => {
    const stateWithNotif = { activeTab: 'home', notification: { type: 'success', message: 'ok' } };
    const state = uiReducer(stateWithNotif, clearNotification());
    expect(state.notification).toBeNull();
  });
});