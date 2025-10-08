import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

@Injectable()
export class MoviesService {
  private favorites: Movie[] = [];

  constructor(private configService: ConfigService) { }

  async searchMovies(query: string, page: number = 1) {
    if (!query || query.trim() === '') {
      return [];
    }
    const apiKey = this.configService.get('OMDB_API_KEY');
    const response = await fetch(
      `http://www.omdbapi.com/?apikey=${apiKey}&s=${query}&page=${page}`,
    );
    const data = await response.json();

    if (!data.Search) {
      return [];
    }

    const mappedMovies = data.Search.map(movie => ({
      imdbID: movie.imdbID,
      Title: movie.Title,
      Year: movie.Year,
      Poster: movie.Poster
    }));

    const moviesMap = new Map();
    mappedMovies.forEach(movie => {
      moviesMap.set(movie.imdbID, movie);
    });

    return Array.from(moviesMap.values());
  }

  addFavorites(movie: Movie) {
    if (!movie || !movie.imdbID) {
      return { success: false }
    }
    const exists = this.favorites.find(f => f.imdbID === movie.imdbID);
    if (exists) {
      return { success: false, message: 'Already in favorites' }
    }
    this.favorites.push(movie);
    return { success: true };
  }

  deleteFavorites(imdbID: string) {
    if (!imdbID) {
      return { success: false }
    }
    this.favorites = this.favorites.filter(movie => movie.imdbID !== imdbID);
    return { success: true }
  }
  getFavorites() {
    return this.favorites;
  }
}
