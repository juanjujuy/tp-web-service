import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PeliculaService } from '../../services/pelicula-service';
import { PeliculaModel } from '../../models/pelicula-model';

@Component({
  selector: 'app-peliculas-component',
  imports: [],
  templateUrl: './peliculas-component.html',
  styleUrl: './peliculas-component.css',
})
export class PeliculasComponent implements OnInit {

  peliculas :Array <PeliculaModel>=[];
  pelicula! : PeliculaModel;

  constructor (
    private peliculaService : PeliculaService,
    private cd: ChangeDetectorRef,
  ) {  }

  cargarPeliculas() {
    this.peliculaService.getMovies().subscribe(
      (resultado) => {
        this.peliculas = new Array<PeliculaModel>();
        resultado.forEach((elemento:any) => {
          this.pelicula = new PeliculaModel();
          Object.assign(this.pelicula, elemento);
          this.peliculas.push(this.pelicula);
          
        });
        console.log(this.peliculas)
        this.cd.detectChanges();
      },
      error => {
        console.log(error)
      }
    )
  }

  ngOnInit(): void {
    
  }
}
