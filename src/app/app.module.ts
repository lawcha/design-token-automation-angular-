import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ArticlesPageComponent } from './pages/articles/articles-page.component';
import { ArticleDetailPageComponent } from './pages/article/article-detail-page.component';
import { ArticleCardComponent } from './shared/article-card/article-card.component';
import { SimilarArticlesComponent } from './shared/similar-articles/similar-articles.component';

@NgModule({
  declarations: [
    AppComponent,
    ArticlesPageComponent,
    ArticleDetailPageComponent,
    ArticleCardComponent,
    SimilarArticlesComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
