import { Routes } from '@angular/router';
import { Parfums } from './parfums/parfums';
import { AddParfum } from './add-parfum/add-parfum';
import { UpdateParfum } from './update-parfum/update-parfum';
import { RechercheParGenreComponent } from './recherche-par-genre/recherche-par-genre.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeGenresComponent } from './liste-genres/liste-genres.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { parfumGuard } from './parfum.guard';

export const routes: Routes = [
    {path: "parfums", component : Parfums},
    {path:"add-parfum", component : AddParfum, canActivate: [parfumGuard]},
    {path: "rechercheParGenre", component : RechercheParGenreComponent},
    {path: "rechercheParNom", component : RechercheParNomComponent},
    {path: "listeGenres", component : ListeGenresComponent, canActivate: [parfumGuard]},
    {path: "login", component : LoginComponent},
    {path: "app-forbidden", component: ForbiddenComponent},
    {path: "", redirectTo: "parfums", pathMatch: "full"},
    {path: "update-parfum/:id", component : UpdateParfum, canActivate: [parfumGuard]}
];
