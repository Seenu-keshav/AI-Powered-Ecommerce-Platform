import React, { createContext, useContext, useState } from "react";

// ---------------------------
// 🔥 Advanced Auth Hook + Context
// Clean • Scalable • UI-aware • Persistent
// ---------------------------

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("_app_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!user);

  // Login function
  const login = async (email) => {
    setLoading(true);

    // Simulated backend login
    const fakeUser = {
      name: "John Doe",
      email,
      avatar: "https://i.pravatar.cc/150?img=68",
      role: "admin",
    };

    localStorage.setItem("_app_user", JSON.stringify(fakeUser));

    setUser(fakeUser);
    setIsAuthenticated(true);
    setLoading(false);

    return true;
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("_app_user");
    setUser(null);
    setIsAuthenticated(false);
  };

  return React.createElement(
    AuthContext.Provider,
    { value: { user, setUser, login, logout, loading, isAuthenticated } },
    children
  );
}

// Custom hook for using auth anywhere
export function useAuth() {
  return useContext(AuthContext);
}


// import { useState } from 'react'
//  export function useAuth() { 
//    const [user, setUser] = useState(null) 
//    return { user, setUser } 
//   }
