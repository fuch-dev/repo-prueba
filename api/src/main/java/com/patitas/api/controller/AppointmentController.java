package com.patitas.api.controller;

import com.patitas.api.model.Appointment;
import com.patitas.api.response.ApiResponse;
import com.patitas.api.service.AppointmentService;
import com.patitas.api.util.LogMessages;
import com.patitas.api.util.ResponseMessages;

import jakarta.validation.Valid;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "${frontend.url}")
public class AppointmentController {

    private static final Logger logger = LoggerFactory.getLogger(AppointmentController.class);

    @Autowired
    private AppointmentService appointmentService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Appointment>>> getAllAppointments() {
        logger.info(LogMessages.RECEIVED_GET_ALL_REQUEST);
        List<Appointment> appointments = appointmentService.getAllAppointments();
        ApiResponse<List<Appointment>> response = new ApiResponse<>("success", HttpStatus.OK.value(), 
            ResponseMessages.APPOINTMENTS_FETCHED_SUCCESSFULLY, appointments);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Appointment>> getAppointmentById(@PathVariable Long id) {
        logger.info(LogMessages.RECEIVED_GET_BY_ID_REQUEST, id);
        Appointment appointment = appointmentService.findAppointmentById(id);
        ApiResponse<Appointment> response = new ApiResponse<>("success", HttpStatus.OK.value(), 
            ResponseMessages.APPOINTMENT_FOUND_SUCCESSFULLY, appointment);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Appointment>> createAppointment(@Valid @RequestBody Appointment appointment) {
        logger.info(LogMessages.RECEIVED_POST_REQUEST);
        Appointment savedAppointment = appointmentService.createNewAppointment(appointment);
        ApiResponse<Appointment> response = new ApiResponse<>("success", HttpStatus.CREATED.value(), 
            ResponseMessages.APPOINTMENT_CREATED_SUCCESSFULLY, savedAppointment);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PatchMapping("/{id}/attend")
    public ResponseEntity<ApiResponse<Appointment>> markAsAttended(@PathVariable Long id) {
        logger.info(LogMessages.RECEIVED_PATCH_ATTEND_REQUEST, id);
        Appointment updatedAppointment = appointmentService.markAppointmentAsAttended(id);
        ApiResponse<Appointment> response = new ApiResponse<>("success", HttpStatus.OK.value(), 
            ResponseMessages.APPOINTMENT_UPDATED_SUCCESSFULLY, updatedAppointment);
        return ResponseEntity.ok(response);
    }
}