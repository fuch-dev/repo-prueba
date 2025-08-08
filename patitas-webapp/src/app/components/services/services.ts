import { Component, ElementRef, ViewChild } from '@angular/core';
import content from '../../../assets/content/texts.json';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services {
  public services = content.services;
  @ViewChild('cardContainer') cardContainer!: ElementRef;

  scroll(direction: number): void {
    const container = this.cardContainer.nativeElement;
    const card = container.querySelector('.service-card');
    if (card) {
      const scrollAmount = card.offsetWidth + 24;
      container.scrollLeft += scrollAmount * direction;
    }
  }
}
