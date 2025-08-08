import { Component } from '@angular/core';
import content from '../../../assets/content/texts.json';

@Component({
  selector: 'app-office',
  imports: [],
  templateUrl: './office.html',
  styleUrl: './office.scss'
})
export class Office {
  public office = content.office;
}
