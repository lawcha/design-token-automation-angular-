import { Component } from '@angular/core';
import { getArticles } from '../../data/articles.mock';
import type { Article } from '../../models/article.model';

@Component({
  selector: 'app-articles-page',
  templateUrl: './articles-page.component.html',
  styleUrl: './articles-page.component.scss',
})
export class ArticlesPageComponent {
  articles: Article[] = getArticles();

  selectedFilter: 'close' | 'new' | 'lt5' = 'new';

  setFilter(filter: 'close' | 'new' | 'lt5') {
    this.selectedFilter = filter;
  }
}

