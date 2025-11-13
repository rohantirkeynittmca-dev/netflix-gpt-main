import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";
import { useDispatch, useSelector } from "react-redux";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();
  const trailerVideo = useSelector((store) => store.movies.trailerVideo);

  useEffect(() => {
    if (trailerVideo) return;

    const getMovieVideos = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
          API_OPTIONS
        );
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const json = await res.json();

        let trailer = json.results.filter((video) => video.type === "Trailer");

        if (trailer.length === 0 && json.results.length > 0) {
          trailer = [json.results[0]];
        }

        dispatch(addTrailerVideo(trailer[0]));
      } catch (error) {
        console.error("Error fetching trailer:", error.message);
      }
    };

    getMovieVideos();
  }, [dispatch, movieId, trailerVideo]);
};

export default useMovieTrailer;
