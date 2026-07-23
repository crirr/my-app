import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './core/components/header/header';
import { HomePageComponent } from './features/home-page/home-page';
import { FooterComponent } from './core/components/footer/footer'; // Добавили импорт футера

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, HomePageComponent, FooterComponent], // Прописали FooterComponent сюда
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'my-app';
}
