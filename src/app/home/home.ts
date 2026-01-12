import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-home',
  standalone: true, // Assuming standalone based on other components
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  featuredProducts: any[] = [];

  constructor(private apiService: Apiservice) { }

  ngOnInit() {
    this.apiService.getProduct().subscribe((data: any) => {
      // Take the first 4 products as featured
      if (data.products && Array.isArray(data.products)) {
        this.featuredProducts = data.products.slice(0, 4);
      }
    });
  }
}
