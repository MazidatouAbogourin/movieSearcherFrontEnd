import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponentComponent } from './login-component/login-component.component';
import { MovieSearchComponentComponent } from './movie-search-component/movie-search-component.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { HighlightAppDirective } from './highlight-app.directive';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponentComponent,
    MovieSearchComponentComponent,
    HighlightAppDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, ReactiveFormsModule, HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
