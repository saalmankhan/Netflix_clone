import { useDispatch } from "react-redux";
import { Card_Banner_url } from "../utils/Constant";
import { setOpen, setId } from "../redux/moveiSlice";

const MoveiCard = ({ posterPath, moveiId }) => {
  if (posterPath === null) return null;
  const dispatch = useDispatch()

  const handleClickOpen = () => {
    dispatch(setId(moveiId))
    dispatch(setOpen(true));
  };

  return (
    <div
      className="w-35 bg-black border border-gray-500"
      onClick={handleClickOpen}
    >
      <img
        className="w-full h-full object-cover"
        src={`${Card_Banner_url}/${posterPath}`}
        alt="Card-Image"
      />
    </div>
  );
};

export default MoveiCard;
