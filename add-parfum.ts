import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Parfum } from '../model/parfum.model';
import { ParfumService } from '../service/parfum.service';
import { Router } from '@angular/router';
import { genre } from '../model/genre.model';

@Component({
  selector: 'app-add-parfum',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-parfum.html',
  styleUrl: './add-parfum.css',
})
export class AddParfum implements OnInit {

  newParfum = new Parfum();
  genres: genre[] = [];
  newIdGenre!: number;

  constructor(
    private parfumService: ParfumService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.parfumService.listeGenres().subscribe(cats => {
      this.genres = cats;
      console.log(cats);
    });
  }

  addParfum() {
    this.newParfum.genre = this.genres.find(cat => cat.idGenre == this.newIdGenre)!;
    this.parfumService.ajouterParfum(this.newParfum).subscribe(prod => {
      console.log(prod);
      this.router.navigate(['/parfums']);
    });
  }
}