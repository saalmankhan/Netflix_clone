import { createContext } from "react";

export const dataContext = createContext();
const AuthContext = ({ children }) => {
  const serverURL = "http://localhost:3000";

  const value = {
    serverURL,
  };

  return <dataContext.Provider value={value}>{children}</dataContext.Provider>;
};

export default AuthContext;
