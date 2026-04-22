import { Component, OnInit } from '@angular/core';
import { Parfum } from '../model/parfum.model';
import { genre } from '../model/genre.model';
import { ParfumService } from '../service/parfum.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recherche-par-genre',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-genre.component.html',
  styles: ``
})
export class RechercheParGenreComponent implements OnInit {

  parfums!: Parfum[];
  IdGenre!: number;
  genres!: genre[];

  constructor(private parfumService: ParfumService) { }

  ngOnInit(): void {
    this.parfumService.listeGenres().subscribe(cats => {
      this.genres = cats;
      console.log(cats);
    });
  }

  onChange() {
    this.parfumService.rechercherParGenre(this.IdGenre).subscribe(prods => {
      this.parfums = prods;
    });
  }
}
