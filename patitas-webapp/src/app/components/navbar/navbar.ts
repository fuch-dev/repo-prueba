import { Component, Output, EventEmitter, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavLinks } from './nav-links/nav-links';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import content from '../../../assets/content/texts.json';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    NavLinks,
    RouterLink
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  public navbar = content.navbar;
  public isLandingPage: boolean = true;
  
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.isLandingPage = (event.urlAfterRedirects === '/' || event.urlAfterRedirects.startsWith('/#'));
    });
  }
}
