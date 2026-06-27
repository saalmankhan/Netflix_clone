import React from "react";
import MoveiCard from "./MoveiCard";

const MoveiList = ({ title, movies, searchMovei }) => {
  return (
    <div>
      <h1 className={`font-medium ${searchMovei ? "text-black text-3xl capitalize" : "text-white"} my-2`}>{title}</h1>
      <div className="overflow-x-auto cursor-pointer flex scrollbar-hide">
        <div className="flex gap-2">
          {movies?.map((movie) => {
            return <MoveiCard key={movie.id} moveiId={movie.id} posterPath={movie.poster_path} />;
          })}
        </div>
      </div>  
    </div>
  );
};

export default MoveiList;
