import axios from "axios";
import { useEffect } from "react";
import { options } from "../utils/Constant";
import { useDispatch, useSelector } from "react-redux";
import { getTrailerOfMovei } from "../redux/moveiSlice";

const VideoBackground = ({ movieId, bool }) => {
  let dispatch = useDispatch();
  let trailerMovei = useSelector((store) => store.moveis.trailerMovei);

  useEffect(() => {
    const getMovieTrailer = async () => {
      if (!movieId) return;
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${movieId}/videos`,
          options
        );
        const trailer = response?.data?.results?.filter((item) => {
          return item.type === "Trailer";
        });
        dispatch(
          getTrailerOfMovei(
            trailer.length > 0 ? trailer[0] : response.data.results[0]
          )
        );
      } catch (error) {
        console.log(error);
      }
    };

    getMovieTrailer();
  }, [movieId]);

  return (
    <div className="w-[vw] overflow-hidden">
      {trailerMovei?.key && (
        <iframe
          className={`${bool ? "w-[400px] h-[300px]" : "w-full aspect-video"}`}
          src={`https://www.youtube.com/embed/${trailerMovei.key}?autoplay=1&mute=1&loop=1&playlist=${trailerMovei.key}`}
          title="YouTube video player"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
};

export default VideoBackground;
