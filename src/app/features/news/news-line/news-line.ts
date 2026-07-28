import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NewsService, ShintopNews } from '../news.service';

@Component({
  selector: 'app-news-line',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-line.html'
})
export class NewsLineComponent implements OnInit {
 
  private newsService = inject(NewsService);
  public newsList: ShintopNews[] = [];

  ngOnInit(): void {
   
    this.newsService.getNews().subscribe((data: ShintopNews[]) => {
      this.newsList = data;
    });
  }
}
