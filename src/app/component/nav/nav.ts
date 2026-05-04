import { Component,signal,effect, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
  styles: [`
    :host { display: block; }
    .font-serif { font-family: 'Playfair Display', serif; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Nav{
  isMenuOpen = signal(false);

  constructor() {
    // Effect to handle scroll locking when signal changes
    effect(() => {
      document.body.style.overflow = this.isMenuOpen() ? 'hidden' : 'auto';
    });
  }

  toggleMenu() {
    this.isMenuOpen.set(!this.isMenuOpen());
  }
}