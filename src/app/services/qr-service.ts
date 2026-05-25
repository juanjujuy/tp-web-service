import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class QrService {

  generarQR(texto: string): string {
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(texto)}`;
  }

}