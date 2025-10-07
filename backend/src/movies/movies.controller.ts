import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
    constructor(private moviesService: MoviesService) { }

    @Get('search')
    SearchMovies(@Query('q') query: string) {
        return this.moviesService.searchMovies(query)
    }

    @Post('favorites')
    addFavorite(@Body('imdbID') imdbID: string) {
        return this.moviesService.addFavorites(imdbID);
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
