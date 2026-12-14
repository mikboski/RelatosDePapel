import React, { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
    //primero miramos si hay un usuario guardado en el localStorage, si no es que no hay ningun usuario logeado
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("relatos-user");
        return saved ? JSON.parse(saved) : null;
    });

    //si cambia el usuario lo guardamos en localstorage, si es null lo borramos del localstorage
    useEffect(() => {
        if (user) {
            localStorage.setItem("relatos-user", JSON.stringify(user));
        } else {
            localStorage.removeItem("relatos-user");
        }
    }, [user]);

    // true si hay usuario, false si no
    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ user, setUser, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
};

