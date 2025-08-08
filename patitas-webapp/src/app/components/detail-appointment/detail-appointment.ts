import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AppointmentFull } from '../../models/appointment-full';
import { AppointmentService } from '../../services/appointment';

@Component({
  selector: 'app-detail-appointment',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detail-appointment.html',
  styleUrl: './detail-appointment.scss'
})
export class DetailAppointment implements OnInit {
  public appointment: AppointmentFull | null = null;

  constructor (
    private route: ActivatedRoute,
    private appointmentService: AppointmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idFromRoute = this.route.snapshot.paramMap.get('id');
    
    if (idFromRoute) {
      const appointmentId = +idFromRoute;
      
      this.appointmentService.getAppointmentById(appointmentId).subscribe(foundAppointment => {
        if (foundAppointment) {
          this.appointment = foundAppointment;
        } else {
          console.error(`No se encontró ninguna cita con el ID: ${appointmentId}`);
        }
      });
    }
  }

  public markAsAttended(): void {
    if (this.appointment && this.appointment.id) {
      this.appointmentService.markAsAttended(this.appointment.id)
        .subscribe({
          next: () => {
            console.log('Cita marcada como atendida con éxito.');
            this.router.navigate(['/appointments']);
          },
          error: (err) => {
            console.error('Error al marcar la cita como atendida', err);
            alert('Hubo un error al actualizar la cita.');
          }
        });
    }
  }

}
