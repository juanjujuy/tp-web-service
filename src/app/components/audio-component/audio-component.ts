import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AudioService } from '../../services/audio-service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-audio-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './audio-component.html',
  styleUrl: './audio-component.css',
})
export class AudioComponent implements OnInit{

  idiomas : Array<string> = [];
  idioma: string ="";
  texto:string="";
  audioUrl!:string;

  constructor( private audioService: AudioService,private cd:ChangeDetectorRef ) {}

  convertirAudio () {
    this.audioService.generarAudio(this.texto,this.idioma).subscribe(
      (audioBlob: Blob) => {
        const url = URL.createObjectURL(audioBlob);
        this.audioUrl= url;
        this.cd.detectChanges();
      }
    );
  }

  ngOnInit(): void {
    this.idiomas = [
  "Afrikaans",  "Arabic",  "Armenian",  "Azerbaijani",  "Belarusian",  "Bosnian",  "Bulgarian",  "Catalan",
  "Chinese",  "Croatian",  "Czech",  "Danish",  "Dutch",  "English",  "Estonian",  "Finnish",  "French",
  "Galician",  "German",  "Greek",  "Hebrew",  "Hindi",  "Hungarian",  "Icelandic",  "Indonesian",  "Italian",
  "Japanese",  "Kannada",  "Kazakh",  "Korean",  "Latvian",  "Lithuanian",  "Macedonian",  "Malay",  "Marathi",
  "Maori",  "Nepali",  "Norwegian",  "Persian",  "Polish",  "Portuguese",  "Romanian",  "Russian",  "Serbian",
  "Slovak",  "Slovenian",  "Spanish",  "Swahili",  "Swedish",  "Tagalog",  "Tamil",  "Thai",  "Turkish",  "Ukrainian",
  "Urdu",  "Vietnamese",  "Welsh"]
  }
}
