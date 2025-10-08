export interface Movie {
    imdbID: string;
    Title: string;
    Year: string;
    Poster: string;
}

const API_URL = 'http://localhost:3000'

export async function searchMovies(query: string, page: number = 1): Promise<Movie[]> {
    const response = await fetch(`${API_URL}/movies/search?q=${query}&page=${page}`)
    const data = await response.json();
    return data;
}

export async function addFavorites(movie: Movie): Promise<{ success: boolean }> {
    const url = `${API_URL}/movies/favorites`;
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(movie)
    })
    const data = await response.json();
    return data;
}

export async function deleteFavorites(imdbID: string): Promise<{ success: boolean }> {
    const url = `${API_URL}/movies/favorites/${imdbID}`;
    const response = await fetch(url, {
        method: 'DELETE',
    })
    const data = await response.json();
    return data;
}

export async function getFavorites(): Promise<Movie[]> {
    const response = await fetch(`${API_URL}/movies/favorites`);
    const data = await response.json();
    return data;
}