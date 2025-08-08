import { Component, Input, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Appointment } from '../../models/appointment';

declare var bootstrap: any;

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  imports: [CommonModule],
  providers: [DatePipe],
  templateUrl: './confirmation-modal.html',
  styleUrls: ['./confirmation-modal.scss']
})
export class ConfirmationModal implements AfterViewInit {
  @Input() appointmentData: Appointment | null = null;
  @Output() confirmed = new EventEmitter<void>();

  private modalInstance: any;

  ngAfterViewInit(): void {
    const modalElement = document.getElementById('confirmationModal');
    if (modalElement) {
      this.modalInstance = new bootstrap.Modal(modalElement);
    }
  }

  public open(): void {
    this.modalInstance.show();
  }

  public close(): void {
    this.modalInstance.hide();
  }

  public onConfirm(): void {
    this.confirmed.emit();
    this.close();
  }
}