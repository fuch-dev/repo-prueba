import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Services } from '../../components/services/services';
import { About } from '../../components/about/about';
import { Office } from '../../components/office/office';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    Services,
    About,
    Office
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
