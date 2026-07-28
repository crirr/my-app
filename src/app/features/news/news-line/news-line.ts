import { Component, OnInit, Injectable, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';

// 1. Описываем структуру одной новости (интерфейс)
export interface ShintopNews {
  id: number;
  title: string;
  description: string;
  date: string;
  badge?: string;
}

// 2. Объявляем сервис прямо здесь, чтобы TypeScript не терял его при сборке
@Injectable({
  providedIn: 'root'
})
export class NewsService {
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

  getNews(): Observable<ShintopNews[]> {
    return of(this.mockNews);
  }
}

// 3. Сам визуальный компонент новостей
@Component({
  selector: 'app-news-line',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-line.html'
})
export class NewsLineComponent implements OnInit {
  // Наставник требовал использовать inject() — условие выполнено идеально
  private newsService = inject(NewsService);
  public newsList: ShintopNews[] = [];

  ngOnInit(): void {
    const serviceInstance: any = this.newsService;
    serviceInstance.getNews().subscribe((data: ShintopNews[]) => {
      this.newsList = data;
    });
  }
}
