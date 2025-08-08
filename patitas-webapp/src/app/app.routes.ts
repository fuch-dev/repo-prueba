import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AdminAppointments } from './pages/admin-appointments/admin-appointments';
import { Appoinment } from './components/appoinment/appoinment';
import { DetailAppointment } from './components/detail-appointment/detail-appointment';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'appointment', component: Appoinment },
    { path: 'appointments/:id', component: DetailAppointment },
    { path: 'appointments', component: AdminAppointments },
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
