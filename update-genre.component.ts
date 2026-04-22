import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { genre } from '../model/genre.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-genre',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-genre.component.html',
  styles: ``
})
export class UpdateGenreComponent implements OnInit {

  @Input()
  genre!: genre;

  @Input()
  ajout!: boolean;

  @Output()
  genreUpdated = new EventEmitter<genre>();

  constructor() { }

  ngOnInit(): void {
    console.log("ngOnInit du composant UpdateGenre ", this.genre);
  }

  saveGenre() {
    this.genreUpdated.emit(this.genre);
  }
}
