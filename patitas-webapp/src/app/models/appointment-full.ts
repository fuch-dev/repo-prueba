import { Appointment } from './appointment';

export interface AppointmentFull extends Appointment {
    id: number;
    attended: boolean;
}