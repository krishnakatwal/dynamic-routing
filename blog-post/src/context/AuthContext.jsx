import { createContext,useContext,useState } from "react";

//create the context
const AuthContext = createContext();


export function AuthProvider({children}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => {
    setIsAuthenticated(true);
  };

  // Simulate logout
  const logout = () => {
    setIsAuthenticated(false);
  };
  return(
  <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
    {children}
  </AuthContext.Provider>
  );
}

// 3. Custom hook to use AuthContext easily
export function useAuth() {
  return useContext(AuthContext);
}
