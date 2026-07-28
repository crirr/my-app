import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// Поднимаемся на уровень вверх в папку features и заходим в изолированную фичу news
import { NewsLineComponent } from '../news/news-line/news-line';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, NewsLineComponent],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePageComponent {
  onExpertClick(): void {
    alert('Связываемся с экспертом Шинтоп...');
  }

  onVinSearch(): void {
    alert('Запущен поиск по VIN-коду в каталоге деталей!');
  }
}
