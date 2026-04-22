import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Parfum } from '../model/parfum.model';
import { genre } from '../model/genre.model';
import { GenreWrapper } from '../model/genreWrapper.model';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root',
})
export class ParfumService {

  apiURL: string = 'http://localhost:8082/parfum/api';
  apiURLGenre: string = 'http://localhost:8082/parfum/api/genre';

  constructor(private http: HttpClient) {}

  // ── Parfums ──────────────────────────────────────────────────────────────

  listeParfums(): Observable<Parfum[]> {
    return this.http.get<Parfum[]>(this.apiURL);
  }

  ajouterParfum(parfum: Parfum): Observable<Parfum> {
    return this.http.post<Parfum>(this.apiURL, parfum, httpOptions);
  }

  consulterParfum(id: number): Observable<Parfum> {
    const url = `${this.apiURL}/${id}`;
    return this.http.get<Parfum>(url);
  }

  updateParfum(parfum: Parfum): Observable<Parfum> {
    return this.http.put<Parfum>(this.apiURL, parfum, httpOptions);
  }

  supprimerParfum(id: number) {
    const url = `${this.apiURL}/${id}`;
    return this.http.delete(url, httpOptions);
  }

  // ── Genres ───────────────────────────────────────────────────────────────

  listeGenres(): Observable<genre[]> {
    return this.http.get<genre[]>(this.apiURLGenre);
  }

  ajouterGenre(genre: genre): Observable<genre> {
    return this.http.post<genre>(this.apiURLGenre, genre, httpOptions);
  }

  rechercherParGenre(idGenre: number): Observable<Parfum[]> {
    const url = `${this.apiURL}/parfumsgenre/${idGenre}`;
    return this.http.get<Parfum[]>(url);
  }

  rechercherParNom(nom: string): Observable<Parfum[]> {
    const url = `${this.apiURL}/parfumsByName/${nom}`;
    return this.http.get<Parfum[]>(url);
  }
}
