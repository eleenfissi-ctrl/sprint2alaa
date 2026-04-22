import { Component, OnInit } from '@angular/core';
import { Parfum } from '../model/parfum.model';
import { ParfumService } from '../service/parfum.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchFilterPipe } from '../search-filter.pipe';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.component.html',
  styles: ``
})
export class RechercheParNomComponent implements OnInit {

  searchTerm: string = '';
  parfums!: Parfum[];

  constructor(private parfumService: ParfumService) { }

  ngOnInit(): void {
    this.parfumService.listeParfums().subscribe(prods => {
      console.log(prods);
      this.parfums = prods;
    });
  }
}
