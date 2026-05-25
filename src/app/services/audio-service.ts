import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, input } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AudioService {

  httpOptions = {
    headers : new HttpHeaders ({
      'Content-Type': 'application/json',

      'x-rapidapi-host':
      'open-ai-text-to-speech1.p.rapidapi.com',

      'x-rapidapi-key':environment.apiKey
    })
  }

  constructor (private _http : HttpClient) {}

  public generarAudio (texto:string, idioma:string) : Observable<Blob> {
    const body = {
      model: "tts-1",
      input: texto,
      instructions: `Speak in ${idioma}.`,
      voice: "alloy"
    };
    return this._http.post('https://open-ai-text-to-speech1.p.rapidapi.com/',body,{
    responseType:'blob',
    headers: this.httpOptions.headers});
  }
}
