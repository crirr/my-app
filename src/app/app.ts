import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // <-- Добавили роутер сюда
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}
