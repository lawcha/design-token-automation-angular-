import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ArticlesPageComponent } from './pages/articles/articles-page.component';
import { ArticleDetailPageComponent } from './pages/article/article-detail-page.component';

const routes: Routes = [
  { path: '', component: ArticlesPageComponent },
  { path: 'article/:id', component: ArticleDetailPageComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
