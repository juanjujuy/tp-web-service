import { Routes } from '@angular/router';
import { PeliculasComponent } from './components/peliculas-component/peliculas-component';
import { CarComponent } from './components/car-component/car-component';
import { ConvertComponent } from './components/convert-component/convert-component';
import { AudioComponent } from './components/audio-component/audio-component';
import { QrComponent } from './components/qr-component/qr-component';

export const routes: Routes = [
    { path: '', component: PeliculasComponent},
    { path: 'pelicula', component: PeliculasComponent},
    { path: "car", component: CarComponent},
    { path: "conversor", component: ConvertComponent},
    { path: "audio",component: AudioComponent},
    { path: "qr", component: QrComponent}
];
