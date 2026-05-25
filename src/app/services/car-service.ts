import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, model } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarService {

  httpOptions= {
    headers:new HttpHeaders({
      'x-rapidapi-host': 'car-specs.p.rapidapi.com',
      'x-rapidapi-key': environment.apiKey,
    })
  }

  constructor (private _http: HttpClient) {}

  public getMarcas(): Observable<any> {
    return this._http.get("https://car-specs.p.rapidapi.com/v2/cars/makes",
      this.httpOptions
    );
  }

  public getModeloPorMarca (marca:string) : Observable<any> {
    return this._http.get(`https://car-specs.p.rapidapi.com/v2/cars/makes/${marca}/models`,
      this.httpOptions)
  }

}
