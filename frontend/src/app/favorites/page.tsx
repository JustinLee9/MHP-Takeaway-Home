'use client'
import { useQuery, useMutation } from "@tanstack/react-query";
import { getFavorites, deleteFavorites } from "../services/api";
import Link from "next/link";

export default function Favorites() {
    // Fetch favorites list
    const { data: favorites, isLoading, refetch } = useQuery({
        queryKey: ['favorites'],
        queryFn: getFavorites,
    });

    // Delete favorite mutation
    const deleteMutation = useMutation({
        mutationFn: deleteFavorites,
        onSuccess: () => {
            refetch();
        }
    });

    return (
        <div className="container mx-auto p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">My Favorites</h1>
                <Link href="/" className="text-blue-500 hover:underline">
                    Back to Search
                </Link>
            </div>

            {isLoading && <div>Loading...</div>}

            {favorites && favorites.length === 0 && (
                <div className="text-center text-gray-600">No favorites yet</div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {favorites?.map((movie) => (
                    <div key={movie.imdbID} className="rounded-lg shadow-md bg-white overflow-hidden">
                        <img src={movie.Poster} alt={movie.Title} className="w-full h-[400px] object-cover" />
                        <div className="p-4 flex flex-col h-[180px]">
                            <div className="flex-grow">
                                <h3 className="font-bold text-lg mb-2 line-clamp-2">{movie.Title}</h3>
                                <p className="text-gray-600 text-sm mb-3">{movie.Year}</p>
                            </div>
                            <button
                                onClick={() => deleteMutation.mutate(movie.imdbID)}
                                className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}