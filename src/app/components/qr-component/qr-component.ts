import { Component } from '@angular/core';
import { QrService } from '../../services/qr-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-qr-component',
  imports: [FormsModule],
  templateUrl: './qr-component.html',
  styleUrl: './qr-component.css',
})
export class QrComponent {
  texto: string = 'Juan Eduardo Lamas LU-3026';
  qrUrl: string = '';

  constructor(private qrService: QrService) { }

  generarQR() {
    this.qrUrl = this.qrService.generarQR(this.texto);
  }
}
