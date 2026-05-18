import { useContext, useState, createContext } from "react";
import type { ReactNode } from 'react'

type AuthProps = {
    children: ReactNode
}

type AuthContextType = {
    status: boolean,
    logIn: () => void,
    logOut: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: AuthProps) => {
    const [status, setStatus] = useState(true)

    const logIn = () => {
        console.log('Log In Called')
        setStatus(true)
    }

    const logOut = () => {
        console.log('Log out Called')
        setStatus(false)
    }

    return (
        <AuthContext.Provider value={{ status, logIn, logOut }} >
            {children}
        </AuthContext.Provider>
    )
}

export const useIsLoggedIn = () => {

    const context = useContext(AuthContext)

    if (!context) {
        throw new Error(
            "useIsLoggedIn must be used inside AuthProvider"
        );
    }

    return context
}