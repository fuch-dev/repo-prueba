package com.patitas.api.service;

import com.patitas.api.exception.ResourceNotFoundException;
import com.patitas.api.model.Appointment;
import com.patitas.api.repository.AppointmentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class AppointmentServiceImplTest {

    @Mock
    private AppointmentRepository appointmentRepository;

    @InjectMocks
    private AppointmentServiceImpl appointmentService;

    private Appointment appointment;

    @BeforeEach
    void setUp() {
        appointment = new Appointment();
        appointment.setId(1L);
        appointment.setPetName("Luna");
        appointment.setAttended(false);
    }

    @Test
    @DisplayName("Debería devolver solo las citas no atendidas")
    void givenAppointments_whenGetAllAppointments_thenReturnsOnlyUnattendedList() {
        Appointment attendedAppointment = new Appointment();
        attendedAppointment.setId(2L);
        attendedAppointment.setPetName("Rocky");
        attendedAppointment.setAttended(true);

        given(appointmentRepository.findAll()).willReturn(List.of(appointment, attendedAppointment));

        List<Appointment> unattendedAppointments = appointmentService.getAllAppointments();

        assertThat(unattendedAppointments).isNotNull();
        assertThat(unattendedAppointments.size()).isEqualTo(1);
        assertThat(unattendedAppointments.get(0).getPetName()).isEqualTo("Luna");
    }

    @Test
    @DisplayName("Debería devolver una cita cuando el ID existe")
    void givenExistingId_whenFindAppointmentById_thenReturnAppointmentObject() {
        given(appointmentRepository.findById(1L)).willReturn(Optional.of(appointment));

        Appointment foundAppointment = appointmentService.findAppointmentById(1L);

        assertThat(foundAppointment).isNotNull();
        assertThat(foundAppointment.getId()).isEqualTo(1L);
    }
    
    @Test
    @DisplayName("Debería lanzar una excepción cuando el ID no existe")
    void givenNonExistingId_whenFindAppointmentById_thenThrowsResourceNotFoundException() {
        given(appointmentRepository.findById(99L)).willReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> {
            appointmentService.findAppointmentById(99L);
        });
    }
    
    @Test
    @DisplayName("Debería guardar y devolver una nueva cita")
    void givenAppointmentObject_whenCreateNewAppointment_thenReturnSavedAppointment() {
        given(appointmentRepository.save(appointment)).willReturn(appointment);

        Appointment savedAppointment = appointmentService.createNewAppointment(appointment);

        assertThat(savedAppointment).isNotNull();
        verify(appointmentRepository).save(appointment);
    }

    @Test
    @DisplayName("Debería marcar una cita como atendida")
    void givenExistingId_whenMarkAsAttended_thenReturnUpdatedAppointment() {
        given(appointmentRepository.findById(1L)).willReturn(Optional.of(appointment));
        
        Appointment updatedAppointment = new Appointment();
        updatedAppointment.setId(1L);
        updatedAppointment.setAttended(true);
        given(appointmentRepository.save(appointment)).willReturn(updatedAppointment);

        Appointment result = appointmentService.markAppointmentAsAttended(1L);

        assertThat(result.isAttended()).isTrue();
    }
}