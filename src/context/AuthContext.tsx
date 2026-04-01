import React, { createContext, useContext, useState } from "react";
import type { User } from "../types/userTypes";
import { authApi } from "../lib/auth";
import { startLogout } from "../lib/authState";


type AuthContextType = {
    user: User | null;
    setUser: (u: User | null) => void;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)

    const logout = async () => {
        startLogout()
        await authApi.logout()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, setUser, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
    return ctx
}