import { genre } from './genre.model';

export class GenreWrapper {
  _embedded!: { genres: genre[] };
}
