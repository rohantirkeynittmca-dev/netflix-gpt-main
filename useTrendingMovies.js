import { useCallback, useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { addTrendingMovies } from "../utils/moviesSlice";
import { useDispatch, useSelector } from "react-redux";

const useTrendingMovies = () => {
    const dispatch = useDispatch();
    const trendingMovies = useSelector((store) => store.movies.trendingMovies);

    const getTrendingMovies = useCallback(async () => {
        try {
            const data = await fetch('https://api.themoviedb.org/3/trending/movie/day?language=en-US', API_OPTIONS);
            if(!data.ok) {
                throw new Error(`TMDB error : ${data.status}`);
            }
            const json = await data.json();

            dispatch(addTrendingMovies (json.results));
        } catch (err) {
            console.error("Error fetching trending movies:", err);
        }
    }, [dispatch]);

    useEffect(() => {
        !trendingMovies && getTrendingMovies();
    }, [trendingMovies, getTrendingMovies]);
};

export default useTrendingMovies;
