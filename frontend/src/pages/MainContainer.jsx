import React from "react";
import VideoBackground from "../components/VideoBackground";
import VideoTitle from "../components/VideoTitle";
import { useSelector } from "react-redux";

const MainContainer = () => {
  const movie = useSelector((store)=> store.moveis.nowPlayingMovei)
  if(!movie) return //Early return

  const { title, overview, id } = movie[4]

  return (
    <div>
      <VideoTitle title={title} overview={overview}/>
      <VideoBackground movieId={id}/>
    </div>
  );
};

export default MainContainer;
