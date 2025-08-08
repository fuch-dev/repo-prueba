import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { AppointmentSummary } from '../../models/appointment-summary';
import { RouterLink } from '@angular/router';
import { AppointmentService } from '../../services/appointment';

@Component({
  selector: 'app-admin-appointments',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-appointments.html',
  styleUrl: './admin-appointments.scss'
})
export class AdminAppointments implements OnInit {
  public appointments$!: Observable<AppointmentSummary[]>;

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.appointments$ = this.appointmentService.listAppointments();
  }
}
