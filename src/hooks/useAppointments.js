import { useDispatch, useSelector } from 'react-redux';
import { addAppointment, deleteAppointment, updateAppointment } from '../store/slices/appointmentsSlice';
import { setNotification } from '../store/slices/uiSlice';
import { v4 as uuidv4 } from 'uuid';

const useAppointments = () => {
  const dispatch = useDispatch();
  const appointments = useSelector((state) => state.appointments.appointments);

  const createAppointment = (data) => {
    const newAppointment = {
      ...data,
      id: uuidv4(),
      status: 'pendiente',
    };
    dispatch(addAppointment(newAppointment));
    dispatch(setNotification({ type: 'success', message: 'Cita agendada correctamente' }));
  };

  const removeAppointment = (id) => {
    dispatch(deleteAppointment(id));
    dispatch(setNotification({ type: 'success', message: 'Cita eliminada' }));
  };

  const editAppointment = (data) => {
    dispatch(updateAppointment(data));
    dispatch(setNotification({ type: 'success', message: 'Cita actualizada' }));
  };

  return { appointments, createAppointment, removeAppointment, editAppointment };
};

export default useAppointments;