package com.patitas.api.service;

import com.patitas.api.model.Appointment;
import java.util.List;

public interface AppointmentService {
    List<Appointment> getAllAppointments(); 
    Appointment findAppointmentById(Long id);
    Appointment createNewAppointment(Appointment appointment);
    Appointment markAppointmentAsAttended(Long id);
}