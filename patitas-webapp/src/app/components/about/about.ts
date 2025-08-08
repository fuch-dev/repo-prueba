import { Component, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import content from '../../../assets/content/texts.json';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  public about = content.about;
}
