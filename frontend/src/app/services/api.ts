export interface Movie {
    imdbID: string;
    Title: string;
    Year: string;
    Poster: string;
}

export async function searchMovies(query: string, page: number=1): Promise<Movie[]> {
    const response = await fetch(`http://localhost:3000/movies/search?q=${query}&page=${page}`)
    const data = await response.json();
    return data;
}

export async function addFavorites(movie: Movie): Promise<{ success: boolean }> {
    const url = 'http://localhost:3000/movies/favorites';
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(movie)
    })
    const data = await response.json();
    return data;
}

export async function deleteFavorites(imdbID: string): Promise<{ success: boolean }> {
    const url = `http://localhost:3000/movies/favorites/${imdbID}`;
    const response = await fetch(url, {
        method: 'DELETE',
    })
    const data = await response.json();
    return data;
}

export async function getFavorites(): Promise<Movie[]> {
    const response = await fetch('http://localhost:3000/movies/favorites');
    const data = await response.json();
    return data;
}