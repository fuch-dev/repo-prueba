package com.patitas.api.service;

import com.patitas.api.exception.ResourceNotFoundException;
import com.patitas.api.model.Appointment;
import com.patitas.api.repository.AppointmentRepository;
import com.patitas.api.util.LogMessages;
import com.patitas.api.util.ResponseMessages;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AppointmentServiceImpl implements AppointmentService {
    private static final Logger logger = LoggerFactory.getLogger(AppointmentServiceImpl.class);

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Override
    public List<Appointment> getAllAppointments() {
        logger.info(LogMessages.FETCHING_ALL_UNATTENDED);
        return appointmentRepository.findAll()
                .stream()
                .filter(appointment -> !appointment.isAttended())
                .collect(Collectors.toList());
    }

    @Override
    public Appointment findAppointmentById(Long id) {
        logger.info(LogMessages.SEARCHING_BY_ID, id);
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(ResponseMessages.APPOINTMENT_NOT_FOUND + id));
    }

    @Override
    public Appointment createNewAppointment(Appointment appointment) {
        logger.info(LogMessages.SAVING_NEW_APPOINTMENT, appointment.getPetName());
        logger.debug(LogMessages.SAVING_APPOINTMENT_DATA_DEBUG, appointment);
        return appointmentRepository.save(appointment);
    }

    @Override
    public Appointment markAppointmentAsAttended(Long id) {
        logger.info(LogMessages.MARKING_AS_ATTENDED, id);
        Appointment appointment = findAppointmentById(id);
        appointment.setAttended(true);
        return appointmentRepository.save(appointment);
    }
}