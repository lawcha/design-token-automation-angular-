import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { getArticleById, getArticles } from '../../data/articles.mock';
import type { Article } from '../../models/article.model';

@Component({
  selector: 'app-article-detail-page',
  templateUrl: './article-detail-page.component.html',
  styleUrl: './article-detail-page.component.scss',
})
export class ArticleDetailPageComponent implements OnInit {
  articles: Article[] = getArticles();
  article?: Article;

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.article = getArticleById(id);
  }
}

