import axios from "axios";
import { Now_Playing_Movei, options } from "../utils/Constant";
import { useDispatch } from "react-redux";
import { getNowPlayingMovei } from "../redux/moveiSlice";

export const useNowPlayingMovei = async () => {
    let dispatch = useDispatch()
  try {
    const response = await axios.get(Now_Playing_Movei, options);
    dispatch(getNowPlayingMovei(response.data.results))
  } catch (error) {
    console.log(error);
  }
};
