import React, { useState } from 'react';
import useAppointments from '../hooks/useAppointments';
import AppointmentCard from '../components/AppointmentCard';
import AppointmentForm from '../components/AppointmentForm';
import '../styles/Agenda.scss';

const Agenda = () => {
  const { appointments } = useAppointments();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="agenda">
      <div className="agenda__header">
        <h1>Agenda de Citas</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cerrar' : '+ Nueva Cita'}
        </button>
      </div>

      {showForm && (
        <AppointmentForm onClose={() => setShowForm(false)} />
      )}

      <div className="agenda__list">
        {appointments.length === 0 ? (
          <p className="agenda__empty">No hay citas agendadas</p>
        ) : (
          appointments.map((apt) => (
            <AppointmentCard key={apt.id} appointment={apt} showActions />
          ))
        )}
      </div>
    </div>
  );
};

export default Agenda;