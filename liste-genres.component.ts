import { Component, OnInit } from '@angular/core';
import { genre } from '../model/genre.model';
import { ParfumService } from '../service/parfum.service';
import { CommonModule } from '@angular/common';
import { UpdateGenreComponent } from '../update-genre/update-genre.component';

@Component({
  selector: 'app-liste-genres',
  standalone: true,
  imports: [CommonModule, UpdateGenreComponent],
  templateUrl: './liste-genres.component.html',
  styles: ``
})
export class ListeGenresComponent implements OnInit {

  genres!: genre[];
  updatedGenre: genre = { idGenre: 0, nomGenre: "" };
  ajout: boolean = true;

  constructor(private parfumService: ParfumService) { }

  ngOnInit(): void {
    this.chargerGenres();
  }

  chargerGenres() {
    this.parfumService.listeGenres().subscribe(cats => {
      this.genres = cats;
      console.log(cats);
    });
  }

  genreUpdated(cat: genre) {
    console.log("Genre updated event", cat);
    this.parfumService.ajouterGenre(cat).subscribe(() => this.chargerGenres());
  }

  updateCat(cat: genre) {
    this.updatedGenre = cat;
    this.ajout = false;
  }
}
