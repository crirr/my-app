import { Component } from '@angular/core';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePageComponent {
  
  // Метод для кнопки "Помощь эксперта"
  onExpertClick(): void {
    alert('Связываемся с экспертом Шинтоп...');
  }

  // Метод для формы VIN-поиска
  onVinSearch(): void {
    alert('Запущен поиск по VIN-коду в каталоге деталей!');
  }
}
