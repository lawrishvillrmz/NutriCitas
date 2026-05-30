import React, { useState } from 'react';
import useAppointments from '../hooks/useAppointments';
import '../styles/AppointmentForm.scss';

const AppointmentForm = ({ onClose }) => {
  const { createAppointment } = useAppointments();
  const [form, setForm] = useState({
    patientName: '',
    date: '',
    time: '',
    reason: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientName || !form.date || !form.time || !form.reason) return;
    createAppointment(form);
    onClose();
  };

  return (
    <div className="appointment-form">
      <h2>Nueva Cita</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre del paciente</label>
          <input
            type="text"
            name="patientName"
            value={form.patientName}
            onChange={handleChange}
            placeholder="Ej: María García"
          />
        </div>
        <div className="form-group">
          <label>Fecha</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Hora</label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Motivo de consulta</label>
          <textarea
            name="reason"
            value={form.reason}
            onChange={handleChange}
            placeholder="Ej: Control de peso, plan nutricional..."
          />
        </div>
        <div className="form-buttons">
          <button type="submit" className="btn-primary">Agendar Cita</button>
          <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
        </div>
      </form>
    </div>
  );
};

export default AppointmentForm;