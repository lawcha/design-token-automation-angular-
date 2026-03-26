import { Component, Input } from '@angular/core';
import type { Article } from '../../models/article.model';

@Component({
  selector: 'app-similar-articles',
  templateUrl: './similar-articles.component.html',
  styleUrl: './similar-articles.component.scss',
})
export class SimilarArticlesComponent {
  @Input({ required: true }) articles: Article[] = [];
  @Input({ required: true }) currentId!: string;

  get similar(): Article[] {
    return this.articles.filter((a) => a.id !== this.currentId).slice(0, 6);
  }
}

