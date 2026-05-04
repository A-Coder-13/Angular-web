import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-shop',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop {

  constructor(private router: Router) {}

  get childActive() {
    return this.router.url.startsWith('/shop/');
  }

}