// // src/context/AuthContext.jsx
// import React, { createContext, useState, useContext, useEffect } from "react";
// import API from '../services/api';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within an AuthProvider");
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(localStorage.getItem("token"));
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const verifyToken = async () => {
//       if (token) {
//         try {
//           const response = await API.get('/api/auth/profile');
//           setUser(response.data.user);
//         } catch (error) {
//           console.error("Token verification failed:", error);
//           localStorage.removeItem("token");
//           setToken(null);
//           setUser(null);
//         }
//       }
//       setLoading(false);
//     };
//     verifyToken();
//   }, [token]);

//   const login = async (email, password) => {
//     try {
//       const response = await API.post('/api/auth/login', { email, password });
//       const { token: tkn, user } = response.data;
//       localStorage.setItem("token", tkn);
//       setToken(tkn);
//       setUser(user);
//       return { success: true };
//     } catch (error) {
//       return { success: false, message: error.response?.data?.message || "Login failed" };
//     }
//   };

//   const signup = async (userData) => {
//     try {
//       const response = await API.post('/api/auth/signup', userData);
//       const { token: tkn, user } = response.data;
//       localStorage.setItem("token", tkn);
//       setToken(tkn);
//       setUser(user);
//       return { success: true };
//     } catch (error) {
//       return { success: false, message: error.response?.data?.message || "Signup failed" };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     setToken(null);
//     setUser(null);
//   };

//   const value = {
//     user,
//     token,
//     login,
//     signup,
//     logout,
//     loading,
//     isAuthenticated: !!token,
//     isAdmin: user?.isAdmin || false
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };

// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";
import API from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      if (token) {
        try {
          const response = await API.get('/api/auth/profile');
          setUser(response.data.user);
        } catch (error) {
          console.error("Token verification failed:", error);
          localStorage.removeItem("token");
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    verifyToken();
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await API.post('/api/auth/login', { email, password });
      const { token: tkn, user } = response.data;

      localStorage.setItem("token", tkn);
      setToken(tkn);
      setUser(user);

      return { success: true, user }; // <-- important!
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await API.post('/api/auth/signup', userData);
      const { token: tkn, user } = response.data;

      localStorage.setItem("token", tkn);
      setToken(tkn);
      setUser(user);

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Signup failed",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!token,
    isAdmin: user?.isAdmin || false,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
