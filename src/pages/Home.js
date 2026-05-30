import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setActiveTab } from '../store/slices/uiSlice';
import useAppointments from '../hooks/useAppointments';
import AppointmentCard from '../components/AppointmentCard';
import '../styles/Home.scss';

const Home = () => {
  const dispatch = useDispatch();
  const { appointments } = useAppointments();

  useEffect(() => {
    dispatch(setActiveTab('home'));
  }, [dispatch]);

  const today = new Date().toLocaleDateString('en-CA');
  const todayAppointments = appointments.filter((apt) => apt.date === today);

  return (
    <div className="home">
      <div className="home__header">
        <h1>¡Bienvenido! </h1>
        <p>Consultorio Nutrición</p>
      </div>

      <div className="home__stats">
        <div className="stat-card">
          <span className="stat-card__number">{appointments.length}</span>
          <span className="stat-card__label">Total citas</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__number">{todayAppointments.length}</span>
          <span className="stat-card__label">Citas hoy</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__number">
            {appointments.filter((a) => a.status === 'completada').length}
          </span>
          <span className="stat-card__label">Completadas</span>
        </div>
      </div>

      <div className="home__today">
        <h2>Citas de hoy</h2>
        {todayAppointments.length === 0 ? (
          <p className="home__empty">No hay citas para hoy</p>
        ) : (
          todayAppointments.map((apt) => (
            <AppointmentCard key={apt.id} appointment={apt} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;