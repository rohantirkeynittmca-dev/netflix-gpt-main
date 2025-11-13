import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies } from "../utils/moviesSlice";
import { API_OPTIONS } from "../utils/constants";

const useNowPlayingMovies = () => {
  const dispatch = useDispatch();

  const nowPlayingMovies = useSelector(
    (store) => store.movies.nowPlayingMovies
  );

  const user = useSelector((store) => store.user);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        if (!API_OPTIONS?.headers?.Authorization) {
          console.warn("TMDB Authorization header not ready yet.");
          return;
        }

        const response = await fetch(
          "https://api.themoviedb.org/3/movie/now_playing?page=1&language=en-US",
          API_OPTIONS
        );

        if (!response.ok) {
          throw new Error("TMDB fetch failed: " + response.status);
        }

        const json = await response.json();
        dispatch(addNowPlayingMovies(json.results || []));
      } catch (err) {
        console.error("getNowPlayingMovies error:", err);
        dispatch(addNowPlayingMovies([])); 
      }
    };

    if (user && !nowPlayingMovies) {
      fetchMovies();
    }
  }, [user, nowPlayingMovies, dispatch]); 
};

export default useNowPlayingMovies;
