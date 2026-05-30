import React from 'react';
import useAppointments from '../hooks/useAppointments';
import '../styles/AppointmentCard.scss';

const AppointmentCard = ({ appointment, showActions }) => {
  const { removeAppointment, editAppointment } = useAppointments();

  const statusColor = {
    pendiente: 'status--pending',
    completada: 'status--done',
    cancelada: 'status--cancelled',
  };

  return (
    <div className="appointment-card">
      <div className="appointment-card__info">
        <h3>{appointment.patientName}</h3>
        <p>📅 {appointment.date} — {appointment.time}</p>
        <p>📋 {appointment.reason}</p>
        <span className={`status ${statusColor[appointment.status]}`}>
          {appointment.status}
        </span>
      </div>
      {showActions && (
        <div className="appointment-card__actions">
          <button
            className="btn-success"
            onClick={() =>
              editAppointment({ ...appointment, status: 'completada' })
            }
          >
            ✓
          </button>
          <button
            className="btn-danger"
            onClick={() => removeAppointment(appointment.id)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default AppointmentCard;