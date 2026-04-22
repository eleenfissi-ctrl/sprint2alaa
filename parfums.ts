import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Parfum } from '../model/parfum.model';
import { ParfumService } from '../service/parfum.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-parfums',
  imports: [CommonModule, RouterLink],
  templateUrl: './parfums.html',
  styleUrl: './parfums.css',
})
export class Parfums implements OnInit {
  parfums = signal<Parfum[]>([]);

  constructor(private parfumService: ParfumService, public authService: AuthService) {}

  ngOnInit(): void {
    this.chargerParfums();
  }

  chargerParfums() {
    this.parfumService.listeParfums().subscribe(prods => {
      console.log(prods);
      this.parfums.set(prods);
    });
  }

  supprimerParfum(p: Parfum) {
    let conf = confirm('Etes-vous sûr ?');
    if (conf)
      this.parfumService.supprimerParfum(p.idParfum!).subscribe(() => {
        console.log('parfum supprimé');
        this.chargerParfums();
      });
  }
}