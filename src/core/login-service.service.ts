import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {
  private API_URL = 'http://localhost:3000';

  constructor(private http : HttpClient) { }
  login(username: string, password: string){
    return this.http.post(`${this.API_URL}/login`, {username, password})
  }
  getMovie(name: string) {
  const params = new HttpParams().set('name', name)
  return this.http.get(`${this.API_URL}/movie`, { params });
}

}
