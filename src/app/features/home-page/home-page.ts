import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// Исправили путь: теперь импорт идет из соседней папки news-line внутри home-page
import { NewsLineComponent } from './news-line/news-line';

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
