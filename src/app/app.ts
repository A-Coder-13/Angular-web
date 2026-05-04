import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet,Router } from '@angular/router';
import { Nav } from "./component/nav/nav";
import { Footer } from './component/footer/footer';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, Nav,Footer,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ElegantWare');
  constructor(public router: Router) {}
}
