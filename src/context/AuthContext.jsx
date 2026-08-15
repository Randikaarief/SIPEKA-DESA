import React, { createContext, useContext, useState, useEffect } from "react";
import { mockUsers } from "../data/mockData";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("sipeka_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [usersList, setUsersList] = useState(() => {
    const savedUsers = localStorage.getItem("sipeka_users_list");
    return savedUsers ? JSON.parse(savedUsers) : mockUsers;
  });

  useEffect(() => {
    localStorage.setItem("sipeka_users_list", JSON.stringify(usersList));
  }, [usersList]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("sipeka_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("sipeka_user");
    }
  }, [user]);

  const login = (identifier, password) => {
    // Cari user berdasarkan NIK atau WA
    const foundUser = usersList.find(
      (u) => (u.nik === identifier || u.wa === identifier) && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      return { success: true, user: foundUser };
    }
    return { success: false, message: "NIK/Nomor WhatsApp atau Kata Sandi salah." };
  };

  const logout = () => {
    setUser(null);
  };

  const registerUser = (nik, wa, nama, password) => {
    // Cek apakah NIK atau WA sudah terdaftar
    const exists = usersList.some((u) => u.nik === nik || u.wa === wa);
    if (exists) {
      return { success: false, message: "NIK atau Nomor WhatsApp sudah terdaftar." };
    }

    const newUser = {
      nik,
      wa,
      nama,
      password,
      role: "warga",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=60" // default avatar
    };

    setUsersList((prev) => [...prev, newUser]);
    setUser(newUser); // Auto login setelah daftar
    return { success: true, user: newUser };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, registerUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
