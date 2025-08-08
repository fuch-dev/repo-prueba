import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable} from 'rxjs';
import { map } from 'rxjs/operators';

import { AppointmentFull } from '../models/appointment-full';
import { AppointmentSummary } from '../models/appointment-summary';
import { Appointment } from '../models/appointment';
import { ApiResponse } from '../models/api-response';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  public addAppointment(appointmentData: Appointment): Observable<AppointmentFull> {
    return this.http.post<ApiResponse<AppointmentFull>>(`${this.apiUrl}/appointments`, appointmentData)
      .pipe(
        map(response => response.data)
      );
  }

  public getAppointmentById(id: number): Observable<AppointmentFull> {
    return this.http.get<ApiResponse<AppointmentFull>>(`${this.apiUrl}/appointments/${id}`)
      .pipe(
        map(response => response.data)
      );
  }

  public listAppointments(): Observable<AppointmentSummary[]> {
    return this.http.get<ApiResponse<AppointmentSummary[]>>(`${this.apiUrl}/appointments`)
      .pipe(
        map(response => response.data)
      );
  }

  public markAsAttended(id: number): Observable<AppointmentFull> {
    return this.http.patch<ApiResponse<AppointmentFull>>(`${this.apiUrl}/appointments/${id}/attend`, null)
      .pipe(
        map(response => response.data)
      );
  }
}