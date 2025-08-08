import { Component, OnInit, ViewChild } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { AppointmentService } from '../../services/appointment';
import content from '../../../assets/content/texts.json';
import { Appointment } from '../../models/appointment';
import { ConfirmationModal } from '../confirmation-modal/confirmation-modal';

@Component({
  selector: 'app-appoinment',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ConfirmationModal
  ],
  templateUrl: './appoinment.html',
  styleUrl: './appoinment.scss'
})

export class Appoinment implements OnInit {
  public appointment = content.appointment;
  public appointmentForm!: FormGroup;

  @ViewChild('confirmationModal') modal!: ConfirmationModal;

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.appointmentForm = new FormGroup({
      firstName: new FormControl('', Validators.required),
      paternalLastName: new FormControl('', Validators.required),
      maternalLastName: new FormControl(''),
      petName: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      confirmEmail: new FormControl('', [Validators.required, Validators.email]),
      date: new FormControl('', Validators.required),
      time: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required)
    },{
      validators: fieldsMatchValidator('email', 'confirmEmail')
    });
  }

  public openConfirmationModal(): void {
    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }
    this.modal.open();
  }

  onSubmit(): void {
    if (this.appointmentForm.valid) {
      const {confirmEmail, ...appointmentData} = this.appointmentForm.value;

      this.appointmentService.addAppointment(this.appointmentForm.value as Appointment)
      .subscribe({
        next: () => {
          alert('¡Cita agendada con éxito!');
            this.appointmentForm.reset();
        },
        error: (error) => {
          error: (err: any) => console.error('Error al agendar la cita:', err)
        }
      });
    } else {
      console.log('El formulario no es válido.');
    }
  }
}

export function fieldsMatchValidator(controlName: string, matchingControlName: string): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const control = formGroup.get(controlName);
    const matchingControl = formGroup.get(matchingControlName);

    if (matchingControl?.errors && !matchingControl.errors['fieldsMismatch']) {
      return null;
    }

    if (control?.value !== matchingControl?.value) {
      matchingControl?.setErrors({ fieldsMismatch: true });
      return { fieldsMismatch: true };
    } else {
      matchingControl?.setErrors(null);
      return null;
    }
  };
}

