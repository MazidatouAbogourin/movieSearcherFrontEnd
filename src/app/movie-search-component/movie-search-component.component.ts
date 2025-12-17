import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, switchMap, throttleTime } from 'rxjs';
import { LoginServiceService } from '../../core/login-service.service';

@Component({
  selector: 'app-movie-search-component',
  templateUrl: './movie-search-component.component.html',
  styleUrl: './movie-search-component.component.scss'
})
export class MovieSearchComponentComponent implements OnInit{

  movieList : any[] =[];
  movieName = new FormControl('');
   constructor(private loginService: LoginServiceService){}
   ngOnInit(): void {
   this.movieName.valueChanges.pipe(debounceTime(500), switchMap(res=> this.loginService.getMovie(res ?? ''))).subscribe({
    next : (data: any)=>{
      console.log(data)
      this.movieList = data.Search || []
    }, 
    error: (err: any)=>{
      console.log(err)
    }

   })
  }


}
