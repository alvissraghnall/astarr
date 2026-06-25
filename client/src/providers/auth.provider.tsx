import { PropsWithChildren, createContext, useContext, useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserDTO } from "../api/api";
import { api } from "../api/client";

export type AuthContextValue = {
    user: UserDTO | null,
    isLoading: boolean,
    login: (user: UserDTO) => void,
    logout: () => Promise<void>,
    whoami: () => Promise<UserDTO | null>
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: PropsWithChildren): JSX.Element => {
    const [user, setUser] = useState<UserDTO | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    // Check if user is logged in on mount
    useEffect(() => {
        whoami();
    }, []);

    const whoami = async (): Promise<UserDTO | null> => {
        try {
            setIsLoading(true);
            const userData = await api.api.authControllerWhoAmI();
            setUser(userData);
            return userData;
        } catch (error) {
            console.log("User not authenticated");
            setUser(null);
            return null;
        } finally {
            setIsLoading(false);
        }
    }

    const login = async (userData: UserDTO) => {
        setUser(userData);
    }

    const logout = async () => {
        try {
            await api.api.authControllerLogout();
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            setUser(null);
            navigate("/", { replace: true })
        }
    }

    const value = useMemo(
        () => ({
            user,
            isLoading,
            login,
            logout,
            whoami
        }), [user, isLoading, login, logout, whoami]
    )

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);