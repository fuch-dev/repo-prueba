import { Component } from '@angular/core';
import content from '../../../assets/content/texts.json';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  public footer = content.footer;
   public currentYear: number = new Date().getFullYear();
}
