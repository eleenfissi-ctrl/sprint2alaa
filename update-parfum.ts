import { Component, OnInit } from '@angular/core';
import { ParfumService } from '../service/parfum.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Parfum } from '../model/parfum.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { genre } from '../model/genre.model';

@Component({
  selector: 'app-update-parfum',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-parfum.html',
  styles: ``,
})
export class UpdateParfum implements OnInit {

  currentParfum: Parfum = new Parfum();
  genres: genre[] = [];
  updatedGenreId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private parfumService: ParfumService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Charger la liste des genres depuis l'API
    this.parfumService.listeGenres().subscribe(cats => {
      this.genres = cats;
      console.log(cats);
    });

    // Charger le parfum à modifier
    this.parfumService.consulterParfum(this.activatedRoute.snapshot.params['id'])
      .subscribe(prod => {
        this.currentParfum = prod;
        this.updatedGenreId = this.currentParfum.genre!.idGenre;
      });
  }

  updateParfum() {
    this.currentParfum.genre = this.genres.find(cat => cat.idGenre == this.updatedGenreId)!;
    this.parfumService.updateParfum(this.currentParfum).subscribe(prod => {
      this.router.navigate(['/parfums']);
    });
  }
}