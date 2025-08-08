import { Component, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import content from '../../../assets/content/texts.json';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  public hero = content.hero;
}
