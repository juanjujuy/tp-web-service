import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment2';

@Injectable({
  providedIn: 'root',
})
export class ConvertService {
  httpOptions = {
    headers: new HttpHeaders({
    'apikey': environment.apiKey
    })
  }

  constructor (private _http:HttpClient) {}

  public getList() :Observable<any> {
    return this._http.get("https://api.apilayer.com/currency_data/list",
      this.httpOptions)
  }

  public getConvert(origen:string,destino:string,monto:number) : Observable<any> {
    return this._http.get(`https://api.apilayer.com/currency_data/convert?to=${destino}&from=${origen}&amount=${monto}`,this.httpOptions)

  }
}
