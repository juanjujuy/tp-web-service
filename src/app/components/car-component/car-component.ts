import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MarcaAutoModel } from '../../models/marca-auto-model';
import { ModeloAutoModel } from '../../models/modelo-auto-model';
import { CarService } from '../../services/car-service';

@Component({
  selector: 'app-car-component',
  imports: [],
  templateUrl: './car-component.html',
  styleUrl: './car-component.css',
})
export class CarComponent implements OnInit{

  marcas: Array<MarcaAutoModel> = [];
  marca!:MarcaAutoModel;

  marcaConsultada: string ="";

  modelos: Array<ModeloAutoModel> = [];
  modelo!: ModeloAutoModel;

  constructor (
    private carService: CarService,
    private cd: ChangeDetectorRef
  ) {}

  cargarMarcas () {
    this.carService.getMarcas().subscribe(
      (resultado) => {
        this.marcas=new Array<MarcaAutoModel>();
        resultado.forEach((elemento:any) => {
          this.marca=new MarcaAutoModel();
          Object.assign(this.marca,elemento);
          this.marcas.push(this.marca);
          
        });
        this.cd.detectChanges();
        console.log(this.marcas);
      },
      error => {
        console.log(error)
      }
    )
  }

  cargarModelosDeMarca(marca:MarcaAutoModel) {
    this.marcaConsultada =marca.name;
    this.carService.getModeloPorMarca(marca.id).subscribe(
      (resultado) => {
        this.modelos=new Array<ModeloAutoModel>();
        resultado.forEach((elemento:any)=>{
          this.modelo=new ModeloAutoModel();
          Object.assign(this.modelo,elemento);
          this.modelos.push(this.modelo);

        });
        this.cd.detectChanges();
        console.log(this.modelos);
      },
      error=>{
        console.log(error)
      }
    )
  }

  ngOnInit(): void {
    
  }

}
