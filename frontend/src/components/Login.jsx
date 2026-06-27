import React, { useState } from "react";
import Header from "./Header";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useContext } from "react";
import { dataContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "../redux/userSlice";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  let { serverURL } = useContext(dataContext);
  let navigate = useNavigate();
  const dispatch = useDispatch();
  const isloading = useSelector((store) => store.users.isloading);

  const handleLogin = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true));
    try {
      const response = await axios.post(
        serverURL + "/api/v1/auth/login",
        {
          email,
          password,
        },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success(response.data.message);
      }
      setEmail("");
      setPassword("");
      dispatch(setUser(response.data.user));
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/");
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div
      className="w-[100vw] h-screen bg-center bg-cover relative"
      style={{
        backgroundImage:
          "url('https://hellopm.co/wp-content/uploads/2024/07/hipertextual-si-te-vas-netflix-no-olvides-descargar-mi-actividad-mi-lista-2019814675.webp')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-20">
        <Header />
        <div className="w-full h-full flex items-center justify-center md:mt-20">
          <form
            onSubmit={handleLogin}
            className="w-[400px] bg-black/85 p-8 rounded-lg text-white"
          >
            <h2 className="text-center font-semibold text-xl pb-10">Login</h2>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full border border-gray-600 p-2 rounded my-4 outline-none"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border border-gray-600 p-2 rounded outline-none"
            />
            <button className="w-full p-2 bg-red-700 mt-6 rounded cursor-pointer">
              {isloading ? "Loading..." : "Login"}
            </button>
            <p className="text-gray-400 text-center mt-2">
              Don't have an account?{" "}
              <Link to="/register" className="text-blue-600">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
