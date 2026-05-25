import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ConvertService } from '../../services/convert-service';
import { ConvertClass } from '../../models/convert-model';
import { MonedaModel } from '../../models/moneda-model';
import { KeyValuePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-convert-component',
  imports: [FormsModule],
  templateUrl: './convert-component.html',
  styleUrl: './convert-component.css',
})
export class ConvertComponent implements OnInit{

  monedas : Array<MonedaModel> = [];
  conversion:ConvertClass = new ConvertClass();
  moneda!:MonedaModel
  formEnviado = false

  constructor(
    private convertService : ConvertService,
    private cd : ChangeDetectorRef
  ) {}

  cargarMonedas() {
    this.convertService.getList().subscribe(
      (resultado) => {
        this.monedas = new Array<MonedaModel>();
        for (let codigo in resultado.currencies) {
          this.moneda=new MonedaModel();
          this.moneda.symbol=codigo;
          this.moneda.name=resultado.currencies[codigo];
          this.monedas.push(this.moneda);
        };
        this.cd.detectChanges();
        console.log(this.monedas);
      },
      error => {
        console.log(error)
      }
    )
  }

  hacerConvercion () {
    this.convertService.getConvert(this.conversion.origen,
                                    this.conversion.destino,
                                    this.conversion.valorOrigen
                                    ).subscribe(
      (resultado) => {
        this.conversion.valorDestino=resultado.result;
        this.cd.detectChanges();
        console.log(this.conversion);
      },
      error => {
        console.log(error);
      }
      
    )
  }

  ngOnInit(): void {
   this.cargarMonedas()
  }
}
