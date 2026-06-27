import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AuthContext from "./context/AuthContext.jsx";
import { store } from "./redux/store"
import { Provider } from "react-redux"

createRoot(document.getElementById("root")).render(
  <AuthContext>
    <Provider store={store}>
      <App />
    </Provider>
  </AuthContext>
);
