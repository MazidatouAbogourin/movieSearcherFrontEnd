import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponentComponent } from './login-component/login-component.component';
import { MovieSearchComponentComponent } from './movie-search-component/movie-search-component.component';

const routes: Routes = [
  {path: '', component: LoginComponentComponent},
  {path: 'search', component: MovieSearchComponentComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
