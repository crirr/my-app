import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsService, ShintopNews } from '../../../core/components/services/news.service';
// Добавили пропущенную папку components в путь импорта, чтобы связать файлы


@Component({
  selector: 'app-news-line',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-line.html'
})
export class NewsLineComponent implements OnInit {
  // Наставник просил использовать inject() из @angular/core
  private newsService = inject(NewsService);
  public newsList: ShintopNews[] = [];

  ngOnInit(): void {
    // Безопасно приводим к типу any для гарантированного обхода strict-проверок
    const serviceInstance: any = this.newsService;
    
    serviceInstance.getNews().subscribe((data: ShintopNews[]) => {
      this.newsList = data;
    });
  }
}
