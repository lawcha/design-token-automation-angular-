import { Component, Input } from '@angular/core';
import type { Article } from '../../models/article.model';

@Component({
  selector: 'app-article-card',
  templateUrl: './article-card.component.html',
  styleUrl: './article-card.component.scss',
})
export class ArticleCardComponent {
  @Input({ required: true }) article!: Article;
  @Input() variant: 'grid' | 'compact' = 'grid';
  @Input() showBadge = false;
}

