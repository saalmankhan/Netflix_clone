import toast, { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import MoveiDialog from "./components/MoveiDialog";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
        </Routes>
        <Toaster />
        <MoveiDialog/>
      </BrowserRouter>
    </div>
  );
};

export default App;
