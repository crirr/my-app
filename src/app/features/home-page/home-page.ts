import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';

// Описываем структуру одной новости (интерфейс) прямо здесь
export interface ShintopNews {
  id: number;
  title: string;
  description: string;
  date: string;
  badge?: string;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css' // Переключите на .scss, если используете Sass
})
export class HomePageComponent implements OnInit {
  
  // Имитируем базу данных (MOCK) прямо внутри компонента
  private mockNews: ShintopNews[] = [
    {
      id: 1,
      title: 'Бесплатный шиномонтаж при покупке комплекта шин',
      description: 'Купите комплект летних или зимних шин из каталога и получите полную балансировку и установку в подарок.',
      date: 'До 31 августа 2026',
      badge: 'Акция'
    },
    {
      id: 2,
      title: 'Скидка 15% на замену моторного масла',
      description: 'При записи через онлайн-форму дарим скидку на все виды импортных синтетических масел и фильтров.',
      date: 'Свежая новость',
      badge: 'Выгода'
    },
    {
      id: 3,
      title: 'Расширенная гарантия на диски колесные',
      description: 'Запускаем программу защиты от повреждений на дорогах. Заменим диск бесплатно при любой непредвиденной ситуации.',
      date: 'Вчера',
    }
  ];

  // Массив, который будет выводиться в HTML шаблоне
  public newsList: ShintopNews[] = [];

  // Имитация метода сервиса, который возвращает поток данных Observable
  private getNewsData(): Observable<ShintopNews[]> {
    return of(this.mockNews);
  }

  ngOnInit(): void {
    // Имитируем подписку на бэкенд, как просил наставник
    this.getNewsData().subscribe((data: ShintopNews[]) => {
      this.newsList = data;
    });
  }

  onExpertClick(): void {
    alert('Связываемся с экспертом Шинтоп...');
  }

  onVinSearch(): void {
    alert('Запущен поиск по VIN-коду в каталоге деталей!');
  }
}
