import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Импортируем CommonModule для будущей работы

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePageComponent {}
