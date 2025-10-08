'use client'
import { useState, useRef, useEffect } from "react";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { searchMovies, addFavorites, getFavorites } from "./services/api";
import Link from "next/link";

export default function Home() {
  // Track search input
  const [query, setQuery] = useState<string>('');

  // Reference for infinite scroll detection
  const loadMoreRef = useRef(null);
  const queryClient = useQueryClient();

  // Fetch movies with pagination
  const { data, isLoading, error, fetchNextPage, hasNextPage } = useInfiniteQuery({
    queryKey: ['movies', query],
    queryFn: ({ pageParam = 1 }) => searchMovies(query, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length === 0) return undefined;
      return allPages.length + 1;
    },
    enabled: !!query
  })

  // Fetch favorites list
  const { data: favorites } = useQuery({
    queryKey: ['favorites'],
    queryFn: getFavorites,
  });

  // Add to favorites mutation
  const addMutation = useMutation({
    mutationFn: addFavorites,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    }
  });

  const isFavorited = (imdbID: string) => {
    return favorites?.some(fav => fav.imdbID === imdbID);
  };

  // Infinite scroll - load more when user reaches bottom
  useEffect(() => {
    if (!hasNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      { threshold: 1.0 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  return (
    <div className="container mx-auto p-8">
      {/* Favorites */}
      <div className="flex justify-end mb-4">
        <Link href="/favorites" className="text-blue-500 hover:underline text-lg">
          View Favorites
        </Link>
      </div>

      {/* Search Input */}
      <div className="flex justify-center mb-8">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for movies..."
          className="w-full max-w-md p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Loading State */}
      {isLoading && <div className="text-center text-gray-600">Loading...</div>}

      {/* Error State */}
      {error && <div className="text-center text-red-600">Error: {error.message}</div>}

      {/* Movie Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {data?.pages.flatMap(page => page).map((movie) => {
          const favorited = isFavorited(movie.imdbID);

          return (
            <div
              key={movie.imdbID}
              className="rounded-lg shadow-md bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Movie Poster */}
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="w-full h-[400px] object-cover"
              />

              {/* Movie Info */}
              <div className="p-4 flex flex-col h-[180px]">
                <div className="flex-grow">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{movie.Title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{movie.Year}</p>
                </div>

                <button
                  onClick={() => addMutation.mutate(movie)}
                  disabled={addMutation.isPending || favorited}
                  className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:bg-gray-400"
                >
                  {favorited ? 'Favorited' : addMutation.isPending ? 'Adding...' : 'Add to Favorites'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div ref={loadMoreRef} className="h-10" />
    </div>
  );
}