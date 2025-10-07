import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MoviesService {
  private favorites: string[] = [];

  constructor(private configService: ConfigService) { }

  async searchMovies(query: string) {
    const apiKey = this.configService.get('OMDB_API_KEY');
    const response = await fetch(
      `http://www.omdbapi.com/?apikey=${apiKey}&s=${query}`,
    );
    const data = await response.json();
    return data.Search.map(movie => ({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster
    }));
  }

  addFavorites(imdbID: string) {
    this.favorites.push(imdbID);
    return { success: true };
  }

  deleteFavorites(imdbID: string) {
    this.favorites = this.favorites.filter(id => id !== imdbID);
    return { success:true }
  }
  getFavorites() {
    return this.favorites;
  }
}
