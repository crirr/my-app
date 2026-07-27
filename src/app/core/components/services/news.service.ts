import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

// Описываем интерфейс новости
export interface ShintopNews {
  id: number;
  title: string;
  description: string;
  date: string;
  badge?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  // Явно указываем массив типов ShintopNews[] для наших данных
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

  // Явно прописываем, что метод возвращает поток с массивом новостей Observable<ShintopNews[]>
  getNews(): Observable<ShintopNews[]> {
    return of(this.mockNews);
  }
}
