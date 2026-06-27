import React, { useContext, useEffect } from "react";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import MainContainer from "./MainContainer";
import MoveiContainer from "./MoveiContainer";
import { useNowPlayingMovei } from "../hooks/useNowPlayingMovei";
import usePopularMovei from "../hooks/usePopularMovei";
import useTopRatedMovei from "../hooks/useTopRatedMovei";
import useUpcomingMovei from "../hooks/useUpcomingMovei";
import SearchMovei from "../components/SearchMovei";

const Home = () => {
  let user = useSelector((store) => store.users.user);
  let toggle = useSelector((store) => store.users.toggle);
  let navigate = useNavigate();

  // custom hooks
  useNowPlayingMovei();
  usePopularMovei();
  useTopRatedMovei();
  useUpcomingMovei();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, []);

  return (
    <div>
      <Header />
      <div>
        {toggle ? (
          <SearchMovei />
        ) : (
          <>
            <MainContainer />
            <MoveiContainer />
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
