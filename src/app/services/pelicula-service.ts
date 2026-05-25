import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PeliculaService {

  httpOptions = {
    headers: new HttpHeaders({
      'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
      'x-rapidapi-key': environment.apiKey,
    })
  }

  constructor(private _http: HttpClient) { }

  public getMovies(): Observable<any> {

    return this._http.get("https://imdb-top-100-movies.p.rapidapi.com",
      this.httpOptions)
  }

}
