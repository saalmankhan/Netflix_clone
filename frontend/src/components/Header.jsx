import axios from "axios";
import { useContext } from "react";
import { IoIosArrowDropdown } from "react-icons/io";
import { useSelector } from "react-redux";
import { dataContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setToggle, setUser } from "../redux/userSlice";
import toast from "react-hot-toast";

const Header = () => {
  const user = useSelector((store) => store.users.user);
  const toggle = useSelector((store) => store.users.toggle);
  const navigate = useNavigate();
  let { serverURL } = useContext(dataContext);
  let dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const response = await axios.get(serverURL + "/api/v1/auth/logout", {
        withCredentials: true,
      });
      dispatch(setUser());
      if (response.data.message) {
        toast.success(response.data.message);
      }
      navigate("/login");
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    }
  };

  const hangleToggle = () => {
    dispatch(setToggle())
  }

  return (
    <div className="flex w-[100vw] z-10 items-center justify-between px-12 py-2 bg-gradient-to-b from-black">
      <img
        className="w-50"
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="NetFlix Logo"
      />
      {user && (
        <div className="flex items-center">
          <IoIosArrowDropdown size={17} color="white" />
          <p className="text-lg font-medium text-white">{user.fullname}</p>
          <div>
            <button
              onClick={handleLogout}
              className="ml-4 px-3 py-1 bg-red-700 text-white rounded cursor-pointer"
            >
              Logout
            </button>
            <button onClick={hangleToggle} className="ml-2 px-3 py-1 bg-red-700 text-white rounded cursor-pointer">
              { toggle ? "Home" : "Search Movie"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
