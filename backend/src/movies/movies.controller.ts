import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { MoviesService , type Movie } from './movies.service';

@Controller('movies')
export class MoviesController {
    constructor(private moviesService: MoviesService) { }

    @Get('search')
    searchMovies(@Query('q') query: string, @Query('page') page: string = '1') {
        return this.moviesService.searchMovies(query, parseInt(page))
    }

    @Post('favorites')
    addFavorite(@Body() movie: Movie) {
        return this.moviesService.addFavorites(movie);
    }

    @Delete('favorites/:imdbID')
    deleteFavorite(@Param('imdbID') imdbID: string) {
        return this.moviesService.deleteFavorites(imdbID);
    }

    @Get('favorites')
    getFavorite() {
        return this.moviesService.getFavorites();
    }
}
