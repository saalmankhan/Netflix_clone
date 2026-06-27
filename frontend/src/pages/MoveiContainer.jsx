import { useSelector } from "react-redux";
import MoveiList from "../components/MoveiList";

const MoveiContainer = () => {
  let movie = useSelector((store) => store.moveis);
  return (
    <div className="bg-black px-12 -mt-32">
      <div>
        <MoveiList title={"Popular Moveis"} movies={movie.popularMovei} />
        <MoveiList title={"Now Playin Moveis"} movies={movie.nowPlayingMovei} />
        <MoveiList title={"Top Rated Moveis"} movies={movie.topRatedMovei} />
        <MoveiList title={"Upcoming Moveis"} movies={movie.upcomingMovei} />
      </div>
    </div>
  );
};

export default MoveiContainer;
