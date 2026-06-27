import axios from "axios";
import React, { useState } from "react";
import { options, SEARCH_MOVEI_URL } from "../utils/Constant";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedMoveiDetials } from "../redux/searchSlice";
import { setLoading } from "../redux/userSlice";
import MoveiList from "./MoveiList";

const SearchMovei = () => {
  let [searchMovei, setSearchMovei] = useState("");
  let dispatch = useDispatch();
  let isLoading = useSelector((store) => store.users.isloading);
  let {moveiName, searchedMoveis} = useSelector((store) => store.search);

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true));;

    try {
      const response = await axios.get(
        `${SEARCH_MOVEI_URL}${searchMovei}&include_adult=false&language=en-US&page=1`,
        options
      );
      const moveis = response.data.results;
      dispatch(setSearchedMoveiDetials({ searchMovei, moveis }));
      setSearchMovei("");
    } catch (error) {
      console.log(error);
    } finally {
      dispatch(setLoading(false));
    }
  };
  return (
    <>
      <div className="flex items-center justify-center w-[100%] mt-40">
        <form
          onSubmit={handleSearchSubmit}
          className="w-[50%] rounded-lg shadow-lg border border-gray-400"
        >
          <div className="flex py-[4px] px-2">
            <input
              value={searchMovei}
              onChange={(e) => {
                setSearchMovei(e.target.value);
              }}
              className="w-full outline-none text-lg"
              type="text"
              placeholder="Search Movei..."
            />
            <button className="bg-red-800 text-white px-4 py-2 rounded cursor-pointer">
              {isLoading ? "Loading..." : "Search"}
            </button>
          </div>
        </form>
      </div>
      <div className="px-12">
        <MoveiList title={moveiName} searchMovei={true} movies={searchedMoveis} />
      </div>
    </>
  );
};

export default SearchMovei;
