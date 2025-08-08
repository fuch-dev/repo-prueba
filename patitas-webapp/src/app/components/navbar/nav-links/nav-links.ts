import { Component, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import content from '../../../../assets/content/texts.json';

@Component({
  selector: 'app-nav-links',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './nav-links.html',
  styleUrls: ['./nav-links.scss']
})
export class NavLinks {
  public navlinks = content.navbar.links;
}